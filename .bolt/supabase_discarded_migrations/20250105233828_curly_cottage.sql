/*
  # Fix policy conflicts and improve security
  
  1. Changes
    - Add policy existence checks
    - Drop and recreate policies safely
    - Add proper security constraints
*/

-- Drop existing policies safely
DO $$ 
DECLARE
  policy_name text;
  table_name text;
BEGIN
  FOR policy_name, table_name IN 
    SELECT p.policyname, t.tablename 
    FROM pg_policies p
    JOIN pg_tables t ON t.tablename = p.tablename
    WHERE t.schemaname = 'public'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I', policy_name, table_name);
  END LOOP;
END $$;

-- Basic profile access
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' AND policyname = 'profiles_select'
  ) THEN
    CREATE POLICY "profiles_select"
      ON profiles FOR SELECT
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' AND policyname = 'profiles_update'
  ) THEN
    CREATE POLICY "profiles_update"
      ON profiles FOR UPDATE
      USING (auth.uid() = id);
  END IF;
END $$;

-- Car listings
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'cars' AND policyname = 'cars_select'
  ) THEN
    CREATE POLICY "cars_select"
      ON cars FOR SELECT
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'cars' AND policyname = 'cars_insert'
  ) THEN
    CREATE POLICY "cars_insert"
      ON cars FOR INSERT
      WITH CHECK (auth.uid() = profile_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'cars' AND policyname = 'cars_update'
  ) THEN
    CREATE POLICY "cars_update"
      ON cars FOR UPDATE
      USING (auth.uid() = profile_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'cars' AND policyname = 'cars_delete'
  ) THEN
    CREATE POLICY "cars_delete"
      ON cars FOR DELETE
      USING (auth.uid() = profile_id);
  END IF;
END $$;

-- Favorites
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'favorites' AND policyname = 'favorites_select'
  ) THEN
    CREATE POLICY "favorites_select"
      ON favorites FOR SELECT
      USING (auth.uid() = user_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'favorites' AND policyname = 'favorites_insert'
  ) THEN
    CREATE POLICY "favorites_insert"
      ON favorites FOR INSERT
      WITH CHECK (auth.uid() = user_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'favorites' AND policyname = 'favorites_delete'
  ) THEN
    CREATE POLICY "favorites_delete"
      ON favorites FOR DELETE
      USING (auth.uid() = user_id);
  END IF;
END $$;

-- Chat rooms
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'chat_rooms' AND policyname = 'chat_rooms_select'
  ) THEN
    CREATE POLICY "chat_rooms_select"
      ON chat_rooms FOR SELECT
      USING (auth.uid() IN (buyer_id, seller_id));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'chat_rooms' AND policyname = 'chat_rooms_insert'
  ) THEN
    CREATE POLICY "chat_rooms_insert"
      ON chat_rooms FOR INSERT
      WITH CHECK (auth.uid() = buyer_id);
  END IF;
END $$;

-- Chat messages
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'chat_messages' AND policyname = 'chat_messages_select'
  ) THEN
    CREATE POLICY "chat_messages_select"
      ON chat_messages FOR SELECT
      USING (EXISTS (
        SELECT 1 FROM chat_rooms
        WHERE chat_rooms.id = chat_messages.room_id
        AND auth.uid() IN (chat_rooms.buyer_id, chat_rooms.seller_id)
      ));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'chat_messages' AND policyname = 'chat_messages_insert'
  ) THEN
    CREATE POLICY "chat_messages_insert"
      ON chat_messages FOR INSERT
      WITH CHECK (
        auth.uid() = sender_id
        AND EXISTS (
          SELECT 1 FROM chat_rooms
          WHERE chat_rooms.id = room_id
          AND auth.uid() IN (chat_rooms.buyer_id, chat_rooms.seller_id)
        )
      );
  END IF;
END $$;

-- Add missing foreign key constraints if they don't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'chat_rooms_buyer_fk'
  ) THEN
    ALTER TABLE chat_rooms ADD CONSTRAINT chat_rooms_buyer_fk 
      FOREIGN KEY (buyer_id) REFERENCES profiles(id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint 
    WHERE conname = 'chat_rooms_seller_fk'
  ) THEN
    ALTER TABLE chat_rooms ADD CONSTRAINT chat_rooms_seller_fk 
      FOREIGN KEY (seller_id) REFERENCES profiles(id);
  END IF;
END $$;

-- Add performance indexes if they don't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'chat_rooms_buyer_id_idx'
  ) THEN
    CREATE INDEX chat_rooms_buyer_id_idx ON chat_rooms(buyer_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'chat_rooms_seller_id_idx'
  ) THEN
    CREATE INDEX chat_rooms_seller_id_idx ON chat_rooms(seller_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'chat_messages_room_id_idx'
  ) THEN
    CREATE INDEX chat_messages_room_id_idx ON chat_messages(room_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'favorites_user_id_idx'
  ) THEN
    CREATE INDEX favorites_user_id_idx ON favorites(user_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'cars_profile_id_idx'
  ) THEN
    CREATE INDEX cars_profile_id_idx ON cars(profile_id);
  END IF;
END $$;