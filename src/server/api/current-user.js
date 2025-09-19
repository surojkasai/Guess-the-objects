// export default async function handler(req, res) {
//   try {
//     // In Devvit, you can access the current user from the request context
//     // The exact implementation may vary based on Devvit's API
//     // This is a placeholder implementation
//     const user = {
//       username: "demo_user", // Replace with actual user data from Devvit context
//       id: "12345"
//     };
    
//     res.status(200).json(user);
//   } catch (error) {
//     console.error('Error getting current user:', error);
//     res.status(500).json({ error: 'Failed to get current user' });
//   }
// }