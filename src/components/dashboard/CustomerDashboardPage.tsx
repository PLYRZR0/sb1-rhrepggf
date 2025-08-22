@@ .. @@
         const { data: activeListings } = await supabase
           .from('cars')
           .select('*')
+          .eq('status', 'active')
+          .gt('listing_ends_at', new Date().toISOString())
           .execute();

         // Get new messages
         const { data: messages } = await supabase
-          .from('messages')
+          .from('chat_messages')
           .select('*')
           .eq('read', false)
+          .eq('receiver_id', user.id)
           .execute();

         // Get expiring listings
         const sevenDaysFromNow = new Date();
         sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);
         
         const { data: expiringListings } = await supabase
           .from('cars')
           .select('*')
+          .eq('status', 'active')
           .lt('listing_ends_at', sevenDaysFromNow.toISOString())
+          .gt('listing_ends_at', new Date().toISOString())
           .execute();

         // Calculate total value
         const totalValue = (activeListings || []).reduce((sum, car) => 
           sum + (car.monthly_price * car.remaining_months), 0
         );

         setStats({
           activeListings: (activeListings || []).length,
           newMessages: (messages || []).length,
           expiringListings: (expiringListings || []).length,
           totalValue
         });
       } catch (error) {
         console.error('Error fetching dashboard stats:', error);
       } finally {
         setLoading(false);
       }
     }

     fetchStats();
   }, [user]);