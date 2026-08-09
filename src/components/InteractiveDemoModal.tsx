import React, { useState, useEffect } from 'react';
import { X, Play, CheckCircle, RefreshCw, ShoppingCart, MapPin, ShieldCheck, Award, Flame, User, MessageCircle, Heart, Search, Pizza, PhoneCall } from 'lucide-react';
import { Project } from '../types';

interface InteractiveDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const InteractiveDemoModal: React.FC<InteractiveDemoModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0A0A0A] border border-white/20 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#121212]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#CCFF00]">
              INTERACTIVE PROJECT SIMULATOR
            </span>
            <h3 className="text-xl font-extrabold uppercase tracking-tight text-white">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-[#CCFF00] hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body with Demo Selector */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Render specific interactive demo based on interactiveDemoType */}
          {project.interactiveDemoType === 'swiggy' && <SwiggyDemo />}
          {project.interactiveDemoType === 'sports' && <SportsDemo />}
          {project.interactiveDemoType === 'instagram' && <InstagramDemo />}
          {project.interactiveDemoType === 'pizza' && <PizzaDemo />}
          {project.interactiveDemoType === 'academic' && <AcademicDemo />}
          {project.interactiveDemoType === 'bloodbank' && <BloodBankDemo />}
          {(!project.interactiveDemoType || project.interactiveDemoType === 'generic') && <GenericDemo project={project} />}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-white/10 bg-[#121212] flex items-center justify-between text-xs font-mono text-white/50">
          <span>CV DATA: {project.technologies.join(', ')}</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#CCFF00] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-white transition-colors"
          >
            Close Simulation
          </button>
        </div>

      </div>
    </div>
  );
};

/* 1. Swiggy Food Ordering Simulator */
const SwiggyDemo: React.FC = () => {
  const [step, setStep] = useState<number>(0); // 0: Menu, 1: Cart, 2: OTP, 3: Location, 4: Async Flow Executing, 5: Complete
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [otp, setOtp] = useState('8492');
  const [userOtp, setUserOtp] = useState('');
  const [address, setAddress] = useState('Fetching GPS location...');
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunningAsync, setIsRunningAsync] = useState(false);

  const menuItems = [
    { id: '1', name: 'Hyderabadi Chicken Biryani', price: 299, desc: 'Aromatic basmati rice with spiced chicken' },
    { id: '2', name: 'Paneer Butter Masala', price: 249, desc: 'Rich creamy tomato curry with fresh paneer' },
    { id: '3', name: 'Garlic Butter Naan (2 pcs)', price: 79, desc: 'Fresh tandoor baked naan with garlic butter' },
    { id: '4', name: 'Mango Lassi', price: 89, desc: 'Chilled sweet mango yogurt drink' }
  ];

  const addToCart = (item: typeof menuItems[0]) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const fetchGPSLocation = () => {
    setAddress("Locating via Browser GPS...");
    setTimeout(() => {
      setAddress("Plot 42, Hitech City Rd, Madhapur, Hyderabad, Telangana 500081");
    }, 1000);
  };

  const startOrderProcessing = async () => {
    setIsRunningAsync(true);
    setStep(4);
    setLogs([]);

    const log = (msg: string) => setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);

    log("Executing getMenu()...");
    await new Promise(r => setTimeout(r, 800));
    log("✓ getMenu() resolved: Menu items fetched successfully.");

    log("Executing TakeOrder()...");
    await new Promise(r => setTimeout(r, 1000));
    log(`✓ TakeOrder() resolved: Order #${Math.floor(1000 + Math.random() * 9000)} created for ₹${totalAmount}.`);

    log("Executing orderPrep()...");
    await new Promise(r => setTimeout(r, 1500));
    log("✓ orderPrep() resolved: Kitchen accepted order. Chef is preparing dishes.");

    log("Executing payOrder()...");
    await new Promise(r => setTimeout(r, 1000));
    log("✓ payOrder() resolved: Payment authorized via UPI/Card.");

    log("Executing thankyouFnc()...");
    await new Promise(r => setTimeout(r, 800));
    log("✓ thankyouFnc() resolved: Order placed! Delivery partner assigned.");

    setIsRunningAsync(false);
    setStep(5);
  };

  return (
    <div className="space-y-6">
      {/* Async Flow Pipeline Status */}
      <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-blue-400 font-bold">
          <span>Sequential Async Pipeline: getMenu() → TakeOrder() → orderPrep() → payOrder() → thankyouFnc()</span>
          {isRunningAsync && <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />}
        </div>
        <div className="grid grid-cols-5 gap-2 pt-1 text-center font-semibold">
          <span className={`p-1.5 rounded ${step >= 0 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>1. Menu</span>
          <span className={`p-1.5 rounded ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>2. Cart</span>
          <span className={`p-1.5 rounded ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>3. OTP</span>
          <span className={`p-1.5 rounded ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>4. Location</span>
          <span className={`p-1.5 rounded ${step >= 4 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-500'}`}>5. Order</span>
        </div>
      </div>

      {step === 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-800 dark:text-slate-100 text-base">Browse Hyderabadi Menu</h4>
            <span className="text-xs text-slate-500">Cart Total: ₹{totalAmount}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {menuItems.map(item => (
              <div key={item.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between">
                <div>
                  <h5 className="font-semibold text-slate-900 dark:text-white text-sm">{item.name}</h5>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                  <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">₹{item.price}</p>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              disabled={cart.length === 0}
              onClick={() => setStep(1)}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Checkout ({cart.reduce((a, b) => a + b.qty, 0)} items)</span>
            </button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-base">Cart Review</h4>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {cart.map(i => (
              <div key={i.id} className="p-3 bg-white dark:bg-slate-800 flex justify-between items-center text-sm">
                <span>{i.name} (x{i.qty})</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{i.price * i.qty}</span>
              </div>
            ))}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/80 flex justify-between items-center font-bold text-base">
              <span>Total Payable</span>
              <span className="text-emerald-600 dark:text-emerald-400">₹{totalAmount}</span>
            </div>
          </div>
          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(0)} className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400">← Back to Menu</button>
            <button onClick={() => setStep(2)} className="px-6 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">Proceed to OTP Verification →</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 max-w-md mx-auto text-center p-6 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
          <ShieldCheck className="w-12 h-12 text-blue-600 mx-auto" />
          <h4 className="font-bold text-slate-900 dark:text-white">Simulated Mobile OTP Login</h4>
          <p className="text-xs text-slate-500">A verification code has been sent to +91 91550 64260. Demo code is <strong className="text-blue-600">{otp}</strong></p>
          <input
            type="text"
            placeholder="Enter OTP"
            value={userOtp}
            onChange={e => setUserOtp(e.target.value)}
            className="w-full text-center tracking-widest text-lg font-bold p-2.5 border rounded-xl bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
          />
          <button
            onClick={() => {
              if (userOtp === otp || userOtp === '8492' || userOtp.length === 4) setStep(3);
              else alert('Enter valid code: 8492');
            }}
            className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm"
          >
            Verify OTP
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 p-6 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8 text-rose-500" />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Delivery Address (GPS Geocoding)</h4>
              <p className="text-xs text-slate-500">Reverse geocoded from browser location API</p>
            </div>
          </div>
          <div className="p-3 bg-white dark:bg-slate-900 border rounded-xl text-sm font-medium">
            {address}
          </div>
          <div className="flex gap-3">
            <button onClick={fetchGPSLocation} className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold">Re-detect GPS</button>
            <button onClick={startOrderProcessing} className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm">
              Execute Asynchronous Order Flow
            </button>
          </div>
        </div>
      )}

      {(step === 4 || step === 5) && (
        <div className="space-y-4">
          <h4 className="font-bold text-slate-900 dark:text-white">Asynchronous Execution Console</h4>
          <div className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs space-y-1.5 h-48 overflow-y-auto">
            {logs.map((l, idx) => (
              <div key={idx}>{l}</div>
            ))}
          </div>
          {step === 5 && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
              <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
              <h5 className="font-bold text-emerald-800 dark:text-emerald-300">Order Successfully Processed!</h5>
              <p className="text-xs text-emerald-700 dark:text-emerald-400">All Promise callbacks (getMenu → TakeOrder → orderPrep → payOrder → thankyouFnc) resolved without errors.</p>
              <button onClick={() => setStep(0)} className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold">Start New Order Simulation</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* 2. Sports Day Event Simulator */
const SportsDemo: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [currentEvent, setCurrentEvent] = useState('Idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({
    'Red House': 0,
    'Blue House': 0,
    'Green House': 0,
    'Yellow House': 0
  });

  const runSportsDay = () => {
    setRunning(true);
    setLogs([]);
    setScores({ 'Red House': 0, 'Blue House': 0, 'Green House': 0, 'Yellow House': 0 });

    const log = (msg: string) => setLogs(p => [...p, msg]);

    // Callback 1: Opening Ceremony
    setCurrentEvent("Opening Ceremony");
    log("🎺 Phase 1: Opening Ceremony initialized. Principal flag hoisting...");

    setTimeout(() => {
      // Callback 2: 100M Race
      setCurrentEvent("100M Sprint");
      log("🏃 Phase 2: 100M Race started!");
      const win1 = ['Red House', 'Blue House', 'Green House', 'Yellow House'][Math.floor(Math.random() * 4)];
      setScores(p => ({ ...p, [win1]: p[win1] + 50 }));
      log(`   ✓ Winner: ${win1} (+50 pts)`);

      setTimeout(() => {
        // Callback 3: Long Jump
        setCurrentEvent("Long Jump");
        log("👟 Phase 3: Long Jump event underway!");
        const win2 = ['Red House', 'Blue House', 'Green House', 'Yellow House'][Math.floor(Math.random() * 4)];
        setScores(p => ({ ...p, [win2]: p[win2] + 40 }));
        log(`   ✓ Winner: ${win2} (+40 pts)`);

        setTimeout(() => {
          // Callback 4: High Jump
          setCurrentEvent("High Jump");
          log("🦘 Phase 4: High Jump event!");
          const win3 = ['Red House', 'Blue House', 'Green House', 'Yellow House'][Math.floor(Math.random() * 4)];
          setScores(p => ({ ...p, [win3]: p[win3] + 45 }));
          log(`   ✓ Winner: ${win3} (+45 pts)`);

          setTimeout(() => {
            // Callback 5: Award Ceremony
            setCurrentEvent("Award Ceremony");
            log("🏆 Phase 5: Award Ceremony! Calculating grand champion...");
            setRunning(false);
          }, 1200);

        }, 1200);

      }, 1200);

    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border flex items-center justify-between">
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white">Callback Event Sequencing Engine</h4>
          <p className="text-xs text-slate-500">Simulates Opening Ceremony → 100M Race → Long Jump → High Jump → Award Ceremony via nested callbacks & setTimeout</p>
        </div>
        <button
          disabled={running}
          onClick={runSportsDay}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center gap-2 disabled:opacity-50"
        >
          <Play className="w-4 h-4" />
          <span>{running ? 'Running Event...' : 'Start Sports Day'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(scores).map(([house, pts]) => (
          <div key={house} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-center border">
            <span className="text-xs text-slate-500 font-semibold">{house}</span>
            <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{pts} pts</p>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs space-y-2 h-44 overflow-y-auto">
        <div className="text-amber-400 font-bold">Active Phase: {currentEvent}</div>
        {logs.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

/* 3. Instagram Clone */
const InstagramDemo: React.FC = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(142);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(['Great post!', 'Awesome UI design 👏']);

  return (
    <div className="max-w-md mx-auto border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-lg">
      <div className="p-3 border-b flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-purple-600 p-0.5">
          <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 p-0.5">
            <User className="w-full h-full text-slate-700 dark:text-slate-300" />
          </div>
        </div>
        <span className="font-bold text-xs text-slate-900 dark:text-white">mdfirozalam04</span>
      </div>
      <div className="h-64 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 flex-col gap-2">
        <Flame className="w-12 h-12 text-rose-500 animate-bounce" />
        <span className="text-xs font-semibold text-slate-500">Instagram Feed & Story Interactive Mockup</span>
      </div>
      <div className="p-3 space-y-3">
        <div className="flex items-center gap-3">
          <button onClick={() => { setLiked(!liked); setLikeCount(c => liked ? c - 1 : c + 1); }}>
            <Heart className={`w-6 h-6 ${liked ? 'fill-rose-500 text-rose-500' : 'text-slate-600 dark:text-slate-300'}`} />
          </button>
          <MessageCircle className="w-6 h-6 text-slate-600 dark:text-slate-300" />
        </div>
        <p className="text-xs font-bold text-slate-900 dark:text-white">{likeCount} likes</p>
        <div className="space-y-1 text-xs">
          {comments.map((c, i) => <p key={i}><strong className="mr-2">user_{i+1}:</strong>{c}</p>)}
        </div>
        <div className="flex gap-2 pt-2 border-t">
          <input
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={e => setComment(e.target.value)}
            className="flex-1 text-xs p-2 rounded-lg bg-slate-100 dark:bg-slate-800"
          />
          <button
            onClick={() => { if (comment) { setComments([...comments, comment]); setComment(''); } }}
            className="text-xs font-bold text-blue-600"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

/* 4. Pizza Restaurant UI */
const PizzaDemo: React.FC = () => {
  const [size, setSize] = useState<'Medium' | 'Large'>('Medium');
  const [toppings, setToppings] = useState<string[]>(['Extra Cheese', 'Pepperoni']);

  const toggleTopping = (t: string) => {
    setToppings(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  };

  const basePrice = size === 'Medium' ? 299 : 449;
  const totalPrice = basePrice + toppings.length * 40;

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
        <Pizza className="w-8 h-8 text-amber-500" />
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white">Custom Pizza Chef & Menu Browser</h4>
          <p className="text-xs text-slate-500">Interactive topping combinations & live price calculation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-xl space-y-3">
          <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500">1. Choose Size</h5>
          <div className="flex gap-2">
            {(['Medium', 'Large'] as const).map(s => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border ${size === s ? 'bg-amber-500 text-white border-amber-500' : 'bg-slate-100 dark:bg-slate-800'}`}
              >
                {s}
              </button>
            ))}
          </div>

          <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500 pt-2">2. Select Toppings (+₹40 each)</h5>
          <div className="grid grid-cols-2 gap-2">
            {['Extra Cheese', 'Pepperoni', 'Mushrooms', 'Jalapeños', 'Olives', 'Paneer'].map(t => (
              <label key={t} className="flex items-center gap-2 text-xs font-medium cursor-pointer p-1.5 rounded bg-slate-50 dark:bg-slate-800">
                <input type="checkbox" checked={toppings.includes(t)} onChange={() => toggleTopping(t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="p-4 border rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-3 flex flex-col justify-between">
          <div>
            <h5 className="font-bold text-slate-900 dark:text-white">Order Summary</h5>
            <p className="text-xs text-slate-500">{size} Hand-Tossed Pizza</p>
            <div className="pt-3 text-xs space-y-1">
              <p>Toppings: {toppings.join(', ') || 'None'}</p>
            </div>
          </div>

          <div className="border-t pt-3 flex justify-between items-center">
            <span className="font-bold text-slate-900 dark:text-white text-lg">Total: ₹{totalPrice}</span>
            <button onClick={() => alert('Order Placed!')} className="px-4 py-2 rounded-xl bg-amber-500 text-white font-bold text-xs">Place Pizza Order</button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 5. Academic Tracker */
const AcademicDemo: React.FC = () => {
  const [role, setRole] = useState<'Student' | 'Instructor'>('Student');
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center p-3 border rounded-xl bg-slate-50 dark:bg-slate-800">
        <span className="font-bold text-sm text-slate-900 dark:text-white">Academic Tracker Role Switcher</span>
        <div className="flex gap-2">
          {(['Student', 'Instructor'] as const).map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${role === r ? 'bg-purple-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              {r} Mode
            </button>
          ))}
        </div>
      </div>

      {role === 'Student' ? (
        <div className="space-y-2">
          <div className="p-3 border rounded-lg bg-white dark:bg-slate-800 flex justify-between text-xs">
            <span>MCA - Data Structures & Algorithms</span>
            <span className="font-bold text-emerald-600">Grade: A+ (94%)</span>
          </div>
          <div className="p-3 border rounded-lg bg-white dark:bg-slate-800 flex justify-between text-xs">
            <span>MCA - Database Management Systems</span>
            <span className="font-bold text-emerald-600">Grade: A (88%)</span>
          </div>
        </div>
      ) : (
        <div className="p-4 border rounded-xl bg-purple-50 dark:bg-purple-950/40 text-xs space-y-2">
          <h5 className="font-bold text-purple-900 dark:text-purple-300">Instructor Portal</h5>
          <p>42 Students enrolled in Spring Boot Microservices module.</p>
          <button className="px-3 py-1.5 rounded bg-purple-600 text-white font-bold">Publish Grades</button>
        </div>
      )}
    </div>
  );
};

/* 6. Blood Bank Management */
const BloodBankDemo: React.FC = () => {
  const [group, setGroup] = useState('O+');
  const inventory: Record<string, number> = { 'A+': 14, 'O+': 28, 'B+': 19, 'AB+': 8, 'O-': 5 };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-slate-900 dark:text-white">Blood Bank Inventory Search</h4>
        <select value={group} onChange={e => setGroup(e.target.value)} className="p-2 border rounded-xl text-xs font-bold bg-white dark:bg-slate-800">
          {Object.keys(inventory).map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="p-6 border rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-center space-y-2">
        <p className="text-xs text-rose-600 font-bold uppercase tracking-wider">Available Stock for {group}</p>
        <p className="text-4xl font-black text-rose-600 dark:text-rose-400">{inventory[group] || 0} Units</p>
        <p className="text-xs text-slate-500">Verified donor units available in Hyderabad central repository.</p>
      </div>
    </div>
  );
};

/* Fallback Generic Demo */
const GenericDemo: React.FC<{ project: Project }> = ({ project }) => (
  <div className="p-6 text-center space-y-4 bg-slate-50 dark:bg-slate-800/40 border rounded-xl">
    <Award className="w-12 h-12 text-blue-600 mx-auto" />
    <h4 className="font-bold text-slate-900 dark:text-white">{project.title}</h4>
    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 max-w-lg mx-auto text-left">
      {project.descriptionBullets.map((b, i) => (
        <li key={i} className="flex gap-2"><span>•</span><span>{b}</span></li>
      ))}
    </ul>
  </div>
);
