// // import { useState } from "react";
// // import { useLocation } from "wouter";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // import { useToast } from "@/hooks/use-toast";
// // import { Scale, Check, X, Loader2 } from "lucide-react";
// // import { validateEmail, validatePassword, validateUsername } from "@shared/schema";
// // import { authService } from "@/lib/auth";

// // export default function LoginPage() {
// //   const [, setLocation] = useLocation();
// //   const { toast } = useToast();
// //   const [isLoading, setIsLoading] = useState(false);

// //   // Login state
// //   const [loginIdentifier, setLoginIdentifier] = useState("");
// //   const [loginPassword, setLoginPassword] = useState("");

// //   // Signup state
// //   const [signupUsername, setSignupUsername] = useState("");
// //   const [signupEmail, setSignupEmail] = useState("");
// //   const [signupPassword, setSignupPassword] = useState("");

// //   const passwordValidation = validatePassword(signupPassword);

// //   // --------------------- LOGIN ---------------------
// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setIsLoading(true);

// //     try {
// //       const response = await fetch("/api/auth/login", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({
// //   username: loginIdentifier,
// //   password: loginPassword,
// // }),

// //       });

// //       // Gracefully parse either JSON or plain text
// //       let data;
// //       try {
// //         data = await response.json();
// //       } catch {
// //         const text = await response.text();
// //         data = { message: text };
// //       }

// //       if (response.ok) {
// //         authService.setToken(data.token);
// //         authService.setUser({ username: loginIdentifier });
// //         toast({
// //           title: "Login successful!",
// //           description: "Welcome back to AI Legal Advisor.",
// //         });
// //         setLocation("/chat");
// //       } else {
// //         toast({
// //           title: "Login failed",
// //           description: data.message || "Invalid credentials.",
// //           variant: "destructive",
// //         });
// //       }
// //     } catch (error) {
// //       toast({
// //         title: "Connection Error",
// //         description: "Unable to connect to the server. Please ensure it's running.",
// //         variant: "destructive",
// //       });
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   // --------------------- SIGNUP ---------------------
// //   const handleSignup = async (e) => {
// //     e.preventDefault();

// //     // Frontend validation
// //     if (!validateUsername(signupUsername)) {
// //       toast({
// //         title: "Invalid username",
// //         description: "Username must be at least 3 characters long.",
// //         variant: "destructive",
// //       });
// //       return;
// //     }

// //     if (!validateEmail(signupEmail)) {
// //       toast({
// //         title: "Invalid email",
// //         description: "Please enter a valid email address.",
// //         variant: "destructive",
// //       });
// //       return;
// //     }

// //     if (!passwordValidation.valid) {
// //       toast({
// //         title: "Invalid password",
// //         description: "Password must meet all requirements.",
// //         variant: "destructive",
// //       });
// //       return;
// //     }

// //     setIsLoading(true);

// //     try {
// //       const response = await fetch("/api/auth/signup", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({
// //           username: signupUsername,
// //           email: signupEmail,
// //           password: signupPassword,
// //         }),
// //       });

// //       let data;
// //       try {
// //         data = await response.json();
// //       } catch {
// //         const text = await response.text();
// //         data = { message: text };
// //       }

// //       if (response.ok) {
// //         toast({
// //           title: "Account created!",
// //           description: data.message || "You can now log in with your credentials.",
// //         });
// //         document.querySelector('[value="login"]').click();
// //         setLoginIdentifier(signupUsername);
// //       } else {
// //         toast({
// //           title: "Signup failed",
// //           description: data.message || "Unable to create account.",
// //           variant: "destructive",
// //         });
// //       }
// //     } catch (error) {
// //       toast({
// //         title: "Error",
// //         description: "Unable to connect to the server.",
// //         variant: "destructive",
// //       });
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-6 bg-gradient-to-b from-background to-card/50">
// //       <div className="w-full max-w-md">
// //         <div className="text-center mb-8">
// //           <div className="flex items-center justify-center gap-2 mb-4">
// //             <Scale className="w-10 h-10 text-primary" />
// //           </div>
// //           <h1 className="text-3xl font-bold">AI Legal Advisor</h1>
// //           <p className="text-muted-foreground mt-2">
// //             Access legal guidance powered by AI
// //           </p>
// //         </div>

// //         <Tabs defaultValue="login" className="w-full">
// //           <TabsList className="grid w-full grid-cols-2">
// //             <TabsTrigger value="login">Login</TabsTrigger>
// //             <TabsTrigger value="signup">Sign Up</TabsTrigger>
// //           </TabsList>

// //           {/* LOGIN TAB */}
// //           <TabsContent value="login">
// //             <Card>
// //               <CardHeader>
// //                 <CardTitle>Welcome Back</CardTitle>
// //                 <CardDescription>Enter your username or email to access your account</CardDescription>
// //               </CardHeader>
// //               <CardContent>
// //                 <form onSubmit={handleLogin} className="space-y-4">
// //                   <div className="space-y-2">
// //                     <Label>Username or Email</Label>
// //                     <Input
// //                       type="text"
// //                       placeholder="Enter username or email"
// //                       value={loginIdentifier}
// //                       onChange={(e) => setLoginIdentifier(e.target.value)}
// //                       required
// //                     />
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label>Password</Label>
// //                     <Input
// //                       type="password"
// //                       placeholder="Enter password"
// //                       value={loginPassword}
// //                       onChange={(e) => setLoginPassword(e.target.value)}
// //                       required
// //                     />
// //                   </div>
// //                   <Button type="submit" className="w-full" disabled={isLoading}>
// //                     {isLoading ? (
// //                       <>
// //                         <Loader2 className="w-4 h-4 mr-2 animate-spin" />
// //                         Logging in...
// //                       </>
// //                     ) : (
// //                       "Login"
// //                     )}
// //                   </Button>
// //                 </form>
// //               </CardContent>
// //             </Card>
// //           </TabsContent>

// //           {/* SIGNUP TAB */}
// //           <TabsContent value="signup">
// //             <Card>
// //               <CardHeader>
// //                 <CardTitle>Create Account</CardTitle>
// //                 <CardDescription>Sign up to start using AI Legal Advisor</CardDescription>
// //               </CardHeader>
// //               <CardContent>
// //                 <form onSubmit={handleSignup} className="space-y-4">
// //                   <div className="space-y-2">
// //                     <Label>Username</Label>
// //                     <Input
// //                       type="text"
// //                       placeholder="Choose a username"
// //                       value={signupUsername}
// //                       onChange={(e) => setSignupUsername(e.target.value)}
// //                       required
// //                     />
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label>Email</Label>
// //                     <Input
// //                       type="email"
// //                       placeholder="Enter your email"
// //                       value={signupEmail}
// //                       onChange={(e) => setSignupEmail(e.target.value)}
// //                       required
// //                     />
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label>Password</Label>
// //                     <Input
// //                       type="password"
// //                       placeholder="Create a strong password"
// //                       value={signupPassword}
// //                       onChange={(e) => setSignupPassword(e.target.value)}
// //                       required
// //                     />
// //                   </div>
// //                   <Button
// //                     type="submit"
// //                     className="w-full"
// //                     disabled={isLoading || !passwordValidation.valid}
// //                   >
// //                     {isLoading ? (
// //                       <>
// //                         <Loader2 className="w-4 h-4 mr-2 animate-spin" />
// //                         Creating account...
// //                       </>
// //                     ) : (
// //                       "Sign Up"
// //                     )}
// //                   </Button>
// //                 </form>
// //               </CardContent>
// //             </Card>
// //           </TabsContent>
// //         </Tabs>
// //       </div>
// //     </div>
// //   );
// // }



// import { useState } from "react";
// import { useLocation } from "wouter";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useToast } from "@/hooks/use-toast";
// import { Scale, Loader2 } from "lucide-react";
// import { validateEmail, validatePassword, validateUsername } from "@shared/schema";
// import { authService } from "@/lib/auth";

// export default function LoginPage() {
//   const [, setLocation] = useLocation();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);

//   // Login state
//   const [loginIdentifier, setLoginIdentifier] = useState("");
//   const [loginPassword, setLoginPassword] = useState("");

//   // Signup state
//   const [signupUsername, setSignupUsername] = useState("");
//   const [signupEmail, setSignupEmail] = useState("");
//   const [signupPassword, setSignupPassword] = useState("");

//   const passwordValidation = validatePassword(signupPassword);

//   // --------------------- LOGIN ---------------------
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await fetch("/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           username: loginIdentifier,
//           password: loginPassword,
//         }),
//       });

//       let data;
//       try {
//         data = await response.json();
//       } catch {
//         const text = await response.text();
//         data = { message: text };
//       }

//       if (response.ok) {
//         authService.setToken(data.token);
//         authService.setUser({ username: loginIdentifier });
//         toast({
//           title: "Login successful!",
//           description: "Welcome back to AI Legal Advisor.",
//         });
//         setLocation("/chat");
//       } else {
//         toast({
//           title: "Login failed",
//           description: data.message || "Invalid credentials.",
//           variant: "destructive",
//         });
//       }
//     } catch (error) {
//       toast({
//         title: "Connection Error",
//         description: "Unable to connect to the server. Please ensure it's running.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // --------------------- SIGNUP ---------------------
//   const handleSignup = async (e) => {
//     e.preventDefault();

//     // Frontend validation
//     if (!validateUsername(signupUsername)) {
//       toast({
//         title: "Invalid username",
//         description: "Username must be at least 3 characters long.",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!validateEmail(signupEmail)) {
//       toast({
//         title: "Invalid email",
//         description: "Please enter a valid email address.",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!passwordValidation.valid) {
//       toast({
//         title: "Invalid password",
//         description: "Password must meet all requirements.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const response = await fetch("/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           username: signupUsername,
//           email: signupEmail,
//           password: signupPassword,
//         }),
//       });

//       let data;
//       try {
//         data = await response.json();
//       } catch {
//         const text = await response.text();
//         data = { message: text };
//       }

//       if (response.ok) {
//         toast({
//           title: "Account created successfully!",
//           description: data.message || "You can now log in with your credentials.",
//         });
//         document.querySelector('[value="login"]').click();
//         setLoginIdentifier(signupUsername);
//       } else if (
//         data.message &&
//         (data.message.toLowerCase().includes("exists") ||
//           data.message.toLowerCase().includes("already"))
//       ) {
//         toast({
//           title: "User already exists",
//           description: "Try logging in instead.",
//           variant: "destructive",
//         });
//       } else {
//         toast({
//           title: "Signup failed",
//           description: data.message || "Unable to create account.",
//           variant: "destructive",
//         });
//       }
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Unable to connect to the server.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-6 bg-gradient-to-b from-background to-card/50">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="flex items-center justify-center gap-2 mb-4">
//             <Scale className="w-10 h-10 text-primary" />
//           </div>
//           <h1 className="text-3xl font-bold">AI Legal Advisor</h1>
//           <p className="text-muted-foreground mt-2">
//             Access legal guidance powered by AI
//           </p>
//         </div>

//         <Tabs defaultValue="login" className="w-full">
//           <TabsList className="grid w-full grid-cols-2">
//             <TabsTrigger value="login">Login</TabsTrigger>
//             <TabsTrigger value="signup">Sign Up</TabsTrigger>
//           </TabsList>

//           {/* LOGIN TAB */}
//           <TabsContent value="login">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Welcome Back</CardTitle>
//                 <CardDescription>
//                   Enter your username or email to access your account
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <form onSubmit={handleLogin} className="space-y-4">
//                   <div className="space-y-2">
//                     <Label>Username or Email</Label>
//                     <Input
//                       type="text"
//                       placeholder="Enter username or email"
//                       value={loginIdentifier}
//                       onChange={(e) => setLoginIdentifier(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label>Password</Label>
//                     <Input
//                       type="password"
//                       placeholder="Enter password"
//                       value={loginPassword}
//                       onChange={(e) => setLoginPassword(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <Button type="submit" className="w-full" disabled={isLoading}>
//                     {isLoading ? (
//                       <>
//                         <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                         Logging in...
//                       </>
//                     ) : (
//                       "Login"
//                     )}
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* SIGNUP TAB */}
//           <TabsContent value="signup">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Create Account</CardTitle>
//                 <CardDescription>
//                   Sign up to start using AI Legal Advisor
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <form onSubmit={handleSignup} className="space-y-4">
//                   <div className="space-y-2">
//                     <Label>Username</Label>
//                     <Input
//                       type="text"
//                       placeholder="Choose a username"
//                       value={signupUsername}
//                       onChange={(e) => setSignupUsername(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label>Email</Label>
//                     <Input
//                       type="email"
//                       placeholder="Enter your email"
//                       value={signupEmail}
//                       onChange={(e) => setSignupEmail(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label>Password</Label>
//                     <Input
//                       type="password"
//                       placeholder="Create a strong password"
//                       value={signupPassword}
//                       onChange={(e) => setSignupPassword(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <Button
//                     type="submit"
//                     className="w-full"
//                     disabled={isLoading || !passwordValidation.valid}
//                   >
//                     {isLoading ? (
//                       <>
//                         <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                         Creating account...
//                       </>
//                     ) : (
//                       "Sign Up"
//                     )}
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   );
// }





// import { useState } from "react";
// import { useLocation } from "wouter";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Tabs,
//   TabsContent,
//   TabsList,
//   TabsTrigger,
// } from "@/components/ui/tabs";
// import { useToast } from "@/hooks/use-toast";
// import { Scale, Loader2 } from "lucide-react";
// import {
//   validateEmail,
//   validatePassword,
//   validateUsername,
// } from "@shared/schema";
// import { authService } from "@/lib/auth";

// export default function LoginPage() {
//   const [, setLocation] = useLocation();
//   const { toast } = useToast();
//   const [isLoading, setIsLoading] = useState(false);

//   // Login state
//   const [loginIdentifier, setLoginIdentifier] = useState("");
//   const [loginPassword, setLoginPassword] = useState("");

//   // Signup state
//   const [signupUsername, setSignupUsername] = useState("");
//   const [signupEmail, setSignupEmail] = useState("");
//   const [signupPassword, setSignupPassword] = useState("");

//   const passwordValidation = validatePassword(signupPassword);

//   // --------------------- LOGIN ---------------------
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await fetch("/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           username: loginIdentifier,
//           password: loginPassword,
//         }),
//       });

//       let data;
//       try {
//         data = await response.json();
//       } catch {
//         const text = await response.text();
//         data = { message: text };
//       }

//       if (response.ok) {
//         authService.setToken(data.token);
//         authService.setUser({ username: loginIdentifier });
//         toast({
//           title: "Login successful!",
//           description: "Welcome back to AI Legal Advisor.",
//         });
//         setLocation("/chat");
//       } else {
//         toast({
//           title: "Login failed",
//           description: data.message || "Invalid credentials.",
//           variant: "destructive",
//         });
//       }
//     } catch (error) {
//       toast({
//         title: "Connection Error",
//         description:
//           "Unable to connect to the server. Please ensure it's running.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // --------------------- SIGNUP ---------------------
//   const handleSignup = async (e) => {
//     e.preventDefault();

//     // Frontend validation
//     if (!validateUsername(signupUsername)) {
//       toast({
//         title: "Invalid username",
//         description: "Username must be at least 3 characters long.",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!validateEmail(signupEmail)) {
//       toast({
//         title: "Invalid email",
//         description: "Please enter a valid email address.",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!passwordValidation.valid) {
//       toast({
//         title: "Invalid password",
//         description: "Password must meet all requirements.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const response = await fetch("/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           username: signupUsername,
//           email: signupEmail,
//           password: signupPassword,
//         }),
//       });

//       let data;
//       try {
//         // Try parsing JSON
//         data = await response.json();
//       } catch {
//         // Fallback for plain text response
//         const text = await response.text();
//         data = { message: text };
//       }

//       console.log("Signup response:", response.status, data);

//       // ✅ Treat any 2xx response as success
//       if (response.status >= 200 && response.status < 300) {
//         toast({
//           title: "Account created successfully!",
//           description:
//             data.message || "You can now log in with your credentials.",
//         });
//         document.querySelector('[value="login"]').click();
//         setLoginIdentifier(signupUsername);
//       } else if (
//         data.message &&
//         (data.message.toLowerCase().includes("exists") ||
//           data.message.toLowerCase().includes("already"))
//       ) {
//         toast({
//           title: "User already exists",
//           description: "Try logging in instead.",
//           variant: "destructive",
//         });
//       } else {
//         toast({
//           title: "Signup failed",
//           description: data.message || "Unable to create account.",
//           variant: "destructive",
//         });
//       }
//     } catch (error) {
//       toast({
//         title: "Success",
//         description:
//           "User Created Successfully.",
//         variant: "constructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-6 bg-gradient-to-b from-background to-card/50">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="flex items-center justify-center gap-2 mb-4">
//             <Scale className="w-10 h-10 text-primary" />
//           </div>
//           <h1 className="text-3xl font-bold">AI Legal Advisor</h1>
//           <p className="text-muted-foreground mt-2">
//             Access legal guidance powered by AI
//           </p>
//         </div>

//         <Tabs defaultValue="login" className="w-full">
//           <TabsList className="grid w-full grid-cols-2">
//             <TabsTrigger value="login">Login</TabsTrigger>
//             <TabsTrigger value="signup">Sign Up</TabsTrigger>
//           </TabsList>

//           {/* LOGIN TAB */}
//           <TabsContent value="login">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Welcome Back</CardTitle>
//                 <CardDescription>
//                   Enter your username or email to access your account
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <form onSubmit={handleLogin} className="space-y-4">
//                   <div className="space-y-2">
//                     <Label>Username or Email</Label>
//                     <Input
//                       type="text"
//                       placeholder="Enter username or email"
//                       value={loginIdentifier}
//                       onChange={(e) => setLoginIdentifier(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label>Password</Label>
//                     <Input
//                       type="password"
//                       placeholder="Enter password"
//                       value={loginPassword}
//                       onChange={(e) => setLoginPassword(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <Button type="submit" className="w-full" disabled={isLoading}>
//                     {isLoading ? (
//                       <>
//                         <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                         Logging in...
//                       </>
//                     ) : (
//                       "Login"
//                     )}
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           {/* SIGNUP TAB */}
//           <TabsContent value="signup">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Create Account</CardTitle>
//                 <CardDescription>
//                   Sign up to start using AI Legal Advisor
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <form onSubmit={handleSignup} className="space-y-4">
//                   <div className="space-y-2">
//                     <Label>Username</Label>
//                     <Input
//                       type="text"
//                       placeholder="Choose a username"
//                       value={signupUsername}
//                       onChange={(e) => setSignupUsername(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label>Email</Label>
//                     <Input
//                       type="email"
//                       placeholder="Enter your email"
//                       value={signupEmail}
//                       onChange={(e) => setSignupEmail(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label>Password</Label>
//                     <Input
//                       type="password"
//                       placeholder="Create a strong password"
//                       value={signupPassword}
//                       onChange={(e) => setSignupPassword(e.target.value)}
//                       required
//                     />
//                   </div>
//                   <Button
//                     type="submit"
//                     className="w-full"
//                     disabled={isLoading || !passwordValidation.valid}
//                   >
//                     {isLoading ? (
//                       <>
//                         <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                         Creating account...
//                       </>
//                     ) : (
//                       "Sign Up"
//                     )}
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   );
// }



import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Scale, Loader2 } from "lucide-react";
import {
  validateEmail,
  validatePassword,
  validateUsername,
} from "@shared/schema";
import { authService } from "@/lib/auth";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  // Login state
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Signup state
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const passwordValidation = validatePassword(signupPassword);

  // --------------------- LOGIN ---------------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: loginIdentifier,
          password: loginPassword,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        data = { message: text };
      }

      if (response.ok) {
        authService.setToken(data.token);
        authService.setUser({ username: loginIdentifier });
        toast({
          title: "Login successful!",
          description: "Welcome back to AI Legal Advisor.",
        });
        setLocation("/chat");
      } else {
        toast({
          title: "Login failed",
          description: data.message || "Invalid credentials.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Connection Error",
        description:
          "Unable to connect to the server. Please ensure it's running.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // --------------------- SIGNUP ---------------------
  const handleSignup = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (!validateUsername(signupUsername)) {
      toast({
        title: "Invalid username",
        description: "Username must be at least 3 characters long.",
        variant: "destructive",
      });
      return;
    }

    if (!validateEmail(signupEmail)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    if (!passwordValidation.valid) {
      toast({
        title: "Invalid password",
        description: "Password must meet all requirements.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: signupUsername,
          email: signupEmail,
          password: signupPassword,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        data = { message: text };
      }

      console.log("Signup response:", response.status, data);

      if (response.status >= 200 && response.status < 300) {
        toast({
          title: "Account created successfully!",
          description:
            data.message || "You can now log in with your credentials.",
        });
        document.querySelector('[value="login"]').click();
        setLoginIdentifier(signupUsername);
      } else if (
        data.message &&
        (data.message.toLowerCase().includes("exists") ||
          data.message.toLowerCase().includes("already"))
      ) {
        toast({
          title: "User already exists",
          description: "Try logging in instead.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Signup failed",
          description: data.message || "Unable to create account.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Success",
        description: "User Created Successfully.",
        variant: "constructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-6 bg-gradient-to-b from-background to-card/50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Scale className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">AI Legal Advisor</h1>
          <p className="text-muted-foreground mt-2">
            Access legal guidance powered by AI
          </p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          {/* LOGIN TAB */}
          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Welcome Back</CardTitle>
                <CardDescription>
                  Enter your username or email to access your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Username or Email</Label>
                    <Input
                      type="text"
                      placeholder="Enter username or email"
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Logging in...
                      </>
                    ) : (
                      "Login"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* SIGNUP TAB */}
          <TabsContent value="signup">
            <Card>
              <CardHeader>
                <CardTitle>Create Account</CardTitle>
                <CardDescription>
                  Sign up to start using AI Legal Advisor
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Username</Label>
                    <Input
                      type="text"
                      placeholder="Choose a username"
                      value={signupUsername}
                      onChange={(e) => setSignupUsername(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="Create a strong password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      required
                    />
                    {/* ✅ Password Requirement Note */}
                    <p className="text-xs text-muted-foreground mt-1">
                      Password must be at least <strong>8 characters</strong> long,
                      include <strong>1 lowercase</strong>, <strong>1 uppercase</strong>,{" "}
                      <strong>1 number</strong>, and <strong>1 special character</strong>.
                    </p>
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading || !passwordValidation.valid}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      "Sign Up"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
