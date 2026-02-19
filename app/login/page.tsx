// 'use client';

// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { loginUser } from '@/services/auth.service';
// import { useAuthStore } from '@/store/auth.store';

// export default function LoginPage() {
//   const router = useRouter();
//   const login = useAuthStore((s) => s.login);

//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [showPass, setShowPass] = useState(false);

 
//   const handleSubmit = async (e:React.FormEvent)=>{
//     e.preventDefault();
//     setError('');

//     if (!username.trim() || !password.trim()){
//       setError('Please fill in all fields');
//       return;
//     }

//     try{
//       setLoading(true);
//       const res = await loginUser(username,password);

//       login(res.user,res.token);

//       document.cookie = `auth-token=${res.token};path=/;max-age=86400`;
//       router.replace('/dashboard');
//     }catch{
//       setError('Invalid username or password.');
//     }finally{
//       setLoading(false)
//     }
//   }

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center relative overflow-hidden"
//       style={{
//         background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0a1e 50%, #0a0a0f 100%)',
//       }}
//     >
//       {/* ── Background blobs ── */}
//       <div
//         className="absolute top-[-120px] left-[-100px] w-[480px] h-[480px] rounded-full blur-[120px] opacity-30 pointer-events-none"
//         style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }}
//       />
//       <div
//         className="absolute bottom-[-100px] right-[-80px] w-[400px] h-[400px] rounded-full blur-[100px] opacity-20 pointer-events-none"
//         style={{ background: 'radial-gradient(circle, #ec4899, transparent 70%)' }}
//       />

//       {/* ── Card ── */}
//       <form
//         onSubmit={handleSubmit}
//         className="relative z-10 w-full max-w-[400px] mx-4 rounded-3xl border border-white/10 p-8 flex flex-col gap-6"
//         style={{
//           background: 'rgba(15, 10, 30, 0.75)',
//           backdropFilter: 'blur(24px)',
//           boxShadow: '0 0 60px rgba(124,58,237,0.15), 0 2px 40px rgba(0,0,0,0.6)',
//         }}
//       >
//         {/* Logo / Icon */}
//         <div className="flex justify-center">
//           <div
//             className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
//             style={{
//               background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
//               boxShadow: '0 0 30px rgba(124,58,237,0.5)',
//             }}
//           >
//             ⚡
//           </div>
//         </div>

//         {/* Heading */}
//         <div className="text-center space-y-1">
//           <h1
//             className="text-2xl font-black tracking-tight"
//             style={{
//               background: 'linear-gradient(90deg, #a78bfa, #f472b6)',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent',
//             }}
//           >
//             Welcome back
//           </h1>
//           <p className="text-sm text-gray-500">
//             Sign in to your admin panel
//           </p>
//         </div>

//         {/* ── Fields ── */}
//         <div className="flex flex-col gap-4">

//           {/* Username */}
//           <div className="flex flex-col gap-1.5">
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
//               Username
//             </label>
//             <div className="relative">
//               <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-base">
//                 👤
//               </span>
//               <input
//                 type="text"
//                 autoComplete="username"
//                 placeholder="Enter your username"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-all duration-200"
//                 style={{
//                   background: 'rgba(255,255,255,0.04)',
//                   border: '1px solid rgba(255,255,255,0.08)',
//                 }}
//                 onFocus={(e) => {
//                   e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.2)';
//                   e.currentTarget.style.borderColor = 'rgba(124,58,237,0.6)';
//                 }}
//                 onBlur={(e) => {
//                   e.currentTarget.style.boxShadow = 'none';
//                   e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
//                 }}
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div className="flex flex-col gap-1.5">
//             <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
//               Password
//             </label>
//             <div className="relative">
//               <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-base">
//                 🔑
//               </span>
//               <input
//                 type={showPass ? 'text' : 'password'}
//                 autoComplete="current-password"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full rounded-xl pl-10 pr-12 py-3 text-sm text-white placeholder-gray-600 outline-none transition-all duration-200"
//                 style={{
//                   background: 'rgba(255,255,255,0.04)',
//                   border: '1px solid rgba(255,255,255,0.08)',
//                 }}
//                 onFocus={(e) => {
//                   e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.2)';
//                   e.currentTarget.style.borderColor = 'rgba(124,58,237,0.6)';
//                 }}
//                 onBlur={(e) => {
//                   e.currentTarget.style.boxShadow = 'none';
//                   e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
//                 }}
//               />
//               {/* Toggle show/hide */}
//               <button
//                 type="button"
//                 onClick={() => setShowPass((p) => !p)}
//                 className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors text-sm"
//                 tabIndex={-1}
//               >
//                 {showPass ? '🙈' : '👁️'}
//               </button>
//             </div>
//           </div>

//           {/* Error */}
//           {error && (
//             <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
//               <span>⚠️</span>
//               {error}
//             </div>
//           )}
//         </div>

//         {/* ── Submit button ── */}
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full py-3 rounded-xl font-bold text-sm text-white tracking-wide transition-all duration-200 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
//           style={{
//             background: loading
//               ? 'rgba(124,58,237,0.4)'
//               : 'linear-gradient(135deg, #7c3aed, #ec4899)',
//             boxShadow: loading ? 'none' : '0 0 24px rgba(124,58,237,0.4)',
//           }}
//         >
//           {loading ? (
//             <span className="flex items-center justify-center gap-2">
//               <svg
//                 className="animate-spin w-4 h-4"
//                 viewBox="0 0 24 24"
//                 fill="none"
//               >
//                 <circle
//                   className="opacity-25"
//                   cx="12"
//                   cy="12"
//                   r="10"
//                   stroke="currentColor"
//                   strokeWidth="4"
//                 />
//                 <path
//                   className="opacity-75"
//                   fill="currentColor"
//                   d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
//                 />
//               </svg>
//               Signing in…
//             </span>
//           ) : (
//             'Sign In →'
//           )}
//         </button>

//         {/* Footer note */}
//         <p className="text-center text-xs text-gray-600">
//           Admin access only · Unauthorized entry is prohibited
//         </p>
//       </form>
//     </div>
//   );
// }

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginUser } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('نام کاربری را وارد کنید');
      return;
    }
    if (!password.trim()) {
      setError('رمز عبور را وارد کنید');
      return;
    }
    if (password.length < 4) {
      setError('رمز عبور باید حداقل ۴ کاراکتر باشد');
      return;
    }

    try {
      setLoading(true);
      const res = await loginUser(username.trim(), password);
      login(res.user, res.token);
      document.cookie = `auth-token=${res.token};path=/;max-age=86400`;
      router.replace('/dashboard');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'نام کاربری یا رمز عبور اشتباه است');
      } else {
        setError('نام کاربری یا رمز عبور اشتباه است');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0a1e 50%, #0a0a0f 100%)',
      }}
    >
      <div
        className="absolute top-[-120px] left-[-100px] w-[480px] h-[480px] rounded-full blur-[120px] opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-100px] right-[-80px] w-[400px] h-[400px] rounded-full blur-[100px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ec4899, transparent 70%)' }}
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-[400px] mx-4 rounded-3xl border border-white/10 p-8 flex flex-col gap-6"
        style={{
          background: 'rgba(15, 10, 30, 0.75)',
          backdropFilter: 'blur(24px)',
          boxShadow: '0 0 60px rgba(124,58,237,0.15), 0 2px 40px rgba(0,0,0,0.6)',
        }}
      >
        <div className="flex justify-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
              boxShadow: '0 0 30px rgba(124,58,237,0.5)',
            }}
          >
            ⚡
          </div>
        </div>

        <div className="text-center space-y-1">
          <h1
            className="text-2xl font-black tracking-tight"
            style={{
              background: 'linear-gradient(90deg, #a78bfa, #f472b6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Welcome back
          </h1>
          <p className="text-sm text-gray-500">Sign in to your admin panel</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Username
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-base">
                👤
              </span>
              <input
                type="text"
                autoComplete="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-all duration-200 disabled:opacity-50"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.2)';
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.6)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-base">
                🔑
              </span>
              <input
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full rounded-xl pl-10 pr-12 py-3 text-sm text-white placeholder-gray-600 outline-none transition-all duration-200 disabled:opacity-50"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.2)';
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.6)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors text-sm"
                tabIndex={-1}
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              <span>⚠️</span>
              {error}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-bold text-sm text-white tracking-wide transition-all duration-200 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: loading
              ? 'rgba(124,58,237,0.4)'
              : 'linear-gradient(135deg, #7c3aed, #ec4899)',
            boxShadow: loading ? 'none' : '0 0 24px rgba(124,58,237,0.4)',
          }}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
                />
              </svg>
              Signing in…
            </span>
          ) : (
            'Sign In →'
          )}
        </button>

        <p className="text-center text-xs text-gray-600">
          Admin access only · Unauthorized entry is prohibited
        </p>
      </form>
    </div>
  );
}

