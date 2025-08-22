-- Update handle_new_user function to be more resilient
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  -- Create profile with safe email handling
  INSERT INTO profiles (
    id,
    contact_email,
    is_admin,
    role,
    created_at,
    updated_at
  ) VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    false,
    'gebruiker',
    now(),
    now()
  );

  -- Create privacy settings
  INSERT INTO privacy_settings (
    user_id,
    show_email,
    show_phone,
    allow_messages,
    marketing_consent,
    data_processing_consent,
    created_at,
    updated_at
  ) VALUES (
    NEW.id,
    false,
    false,
    true,
    false,
    true,
    now(),
    now()
  );

  -- Log successful creation with safe email handling
  INSERT INTO auth_audit_log (
    user_id,
    event_type,
    metadata
  ) VALUES (
    NEW.id,
    'user_created',
    jsonb_build_object(
      'email', COALESCE(NEW.email, '')
    )
  );

  RETURN NEW;
EXCEPTION WHEN others THEN
  -- Log error details but don't block user creation
  INSERT INTO error_logs (
    error_message,
    error_details,
    stack_trace
  ) VALUES (
    SQLERRM,
    'Error creating profile for user ' || NEW.id,
    pg_backend_pid()::text || ' ' || current_timestamp::text
  );
  
  -- Return NEW instead of raising an exception to ensure user creation succeeds
  RETURN NEW;
END;
$$;