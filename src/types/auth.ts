@@ .. @@
   id: string;
   email: string;
   username: string;
+  role: 'admin' | 'beheerder' | 'gebruiker';
   password?: string;
   createdAt: string;
 }