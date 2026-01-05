import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, UserPlus, Stethoscope, Sparkles, Heart, Activity } from 'lucide-react';

export default function Login() {
  const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 });
  const { signIn, signUp } = useAuth();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    
    handleResize(); // Set initial size
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        if (!fullName.trim()) {
          setError('Please enter your full name');
          setLoading(false);
          return;
        }
        const { error } = await signUp(email, password, fullName);
        if (error) setError(error.message);
      } else {
        const { error } = await signIn(email, password);
        if (error) setError(error.message);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  // Generate floating particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-200/30 via-blue-100/30 to-indigo-100/30 animate-gradient-shift" />
      
      {/* Floating 3D Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm animate-float"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              transform: 'translateZ(0)',
            }}
          />
        ))}
      </div>

      {/* 3D Medical Icons Floating */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 text-white/5 animate-float-3d" style={{ animationDelay: '0s' }}>
          <Stethoscope className="w-full h-full" />
        </div>
        <div className="absolute top-40 right-20 w-24 h-24 text-white/5 animate-float-3d" style={{ animationDelay: '2s' }}>
          <Heart className="w-full h-full" />
        </div>
        <div className="absolute bottom-32 left-20 w-28 h-28 text-white/5 animate-float-3d" style={{ animationDelay: '4s' }}>
          <Activity className="w-full h-full" />
        </div>
        <div className="absolute bottom-20 right-32 w-20 h-20 text-white/5 animate-float-3d" style={{ animationDelay: '6s' }}>
          <Sparkles className="w-full h-full" />
        </div>
      </div>

      {/* Mouse-following light effect */}
      <div
        className="absolute w-96 h-96 bg-sky-300/30 rounded-full blur-3xl pointer-events-none transition-all duration-300 ease-out"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="w-full max-w-md relative z-10">
        {/* Glassmorphism Card with 3D Effect */}
        <div
          className="glass-card group relative"
          style={{
            transform: `perspective(1000px) rotateY(${(mousePosition.x - windowSize.width / 2) / 50}deg) rotateX(${-(mousePosition.y - windowSize.height / 2) / 50}deg)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-300/40 via-blue-200/40 to-indigo-200/40 blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
          
          {/* Main card content */}
          <div className="relative bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-white/40 shadow-2xl">
            {/* Animated icon container */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative">
                {/* Glowing ring */}
                <div className="absolute inset-0 w-20 h-20 bg-sky-400/30 rounded-full blur-xl animate-pulse" />
                {/* Icon container with 3D effect */}
                <div className="relative w-20 h-20 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Stethoscope className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-slate-700 animate-fade-in">
                Doctor Dashboard
              </h1>
              <p className="text-gray-600 text-sm mt-2 animate-fade-in-delay">
                {isSignUp ? 'Create your account' : 'Sign in to your account'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignUp && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 bg-white/70 backdrop-blur-sm border border-white/40 rounded-xl text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none transition-all hover:bg-white/80"
                      placeholder="Dr. John Smith"
                      required
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/70 backdrop-blur-sm border border-white/40 rounded-xl text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none transition-all hover:bg-white/80"
                    placeholder="doctor@hospital.com"
                    required
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white/70 backdrop-blur-sm border border-white/40 rounded-xl text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none transition-all hover:bg-white/80"
                    placeholder="••••••••"
                    required
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </div>

              {!isSignUp && (
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-white/10 border-white/20 rounded focus:ring-blue-400 focus:ring-2"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl text-red-200 text-sm animate-shake">
                  {error}
                </div>
              )}

              {USE_MOCK && error && error.toLowerCase().includes('invalid') && (
                <div className="mt-3 p-3 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-xl text-yellow-200 text-sm">
                  Demo credentials (use these to sign in):
                  <ul className="mt-2 text-left list-disc list-inside space-y-1">
                    <li>
                      Email: <strong>user1@gmail.com</strong> — Password: <strong>user1234</strong>
                    </li>
                    <li>
                      Email: <strong>sample.doctor@example.com</strong> — Password: <strong>Password123!</strong>
                    </li>
                  </ul>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full relative bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-400 hover:to-blue-400 text-white font-medium py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transform duration-200 overflow-hidden group"
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {isSignUp ? (
                      <>
                        <UserPlus className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">Create Account</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">Sign In</span>
                      </>
                    )}
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError('');
                }}
                className="text-sm text-gray-700 hover:text-sky-600 font-medium transition-colors relative group"
              >
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-500 group-hover:w-full transition-all duration-300" />
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6 backdrop-blur-sm">
          🔒 Secure medical dashboard for healthcare professionals
        </p>
      </div>
    </div>
  );
}
