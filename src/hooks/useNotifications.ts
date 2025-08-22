@@ .. @@
-import { supabase } from '../lib/supabase';
import { db } from '../lib/database/storage';
+import { getNotifications, markAsRead, markAllAsRead, deleteNotification } from '../lib/api/notifications';
 import type { Notification } from '../types/notifications';
 
 export function useNotifications() {
@@ .. @@
     async function fetchNotifications() {
       try {
         setLoading(true);
         setError(null);
-        const { data, error } = await supabase
-          .from('notifications')
-          .select('*')
-          .order('created_at', { ascending: false });
+        const { data, error } = await getNotifications();
         if (error) throw error;
+        setNotifications(data || []);
        const notifications = db.find<Notification>('notifications', {});
        notifications.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setNotifications(notifications);
       } catch (err) {
         setError(err instanceof Error ? err.message : 'Failed to load notifications');
       } finally {
         setLoading(false);
       }
     }
     fetchNotifications();
-  }, [user]);
+  }, [user?.id]);