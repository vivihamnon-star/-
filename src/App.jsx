import React, { useState, useEffect } from 'react';
import {
  BookOpen, Layout, Printer, Edit3, Image as ImageIcon, Save, Lock, Unlock,
  ChevronRight, ArrowLeft, CheckCircle, Star, Award, Heart, Share2, Link as LinkIcon
} from 'lucide-react';

// --- SVG Generators for Mock Images & Certificates ---
const createSvgUri = (svg) => {
  const encoded = svg
    .replace(/"/g, "'")
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/{/g, "%7B")
    .replace(/}/g, "%7D")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E")
    .replace(/\s+/g, " ");
  return `data:image/svg+xml,${encoded}`;
};

const makeCert = (title, color) => createSvgUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="#f8fafc" />
    <rect x="20" y="20" width="760" height="560" fill="none" stroke="${color}" stroke-width="12" />
    <rect x="30" y="30" width="740" height="540" fill="none" stroke="#e2e8f0" stroke-width="2" />
    <text x="400" y="160" font-family="sans-serif" font-size="38" font-weight="bold" fill="#1e293b" text-anchor="middle">CERTIFICATE OF ACHIEVEMENT</text>
    <text x="400" y="240" font-family="sans-serif" font-size="24" fill="#64748b" text-anchor="middle">เกียรติบัตรฉบับนี้ให้ไว้เพื่อแสดงว่า</text>
    <text x="400" y="330" font-family="sans-serif" font-size="48" font-weight="bold" fill="#0f172a" text-anchor="middle">นายชญาพิพรรธน์ ศรีสุพรรณ</text>
    <text x="400" y="430" font-family="sans-serif" font-size="26" font-weight="bold" fill="${color}" text-anchor="middle">${title}</text>
    <line x1="200" y1="520" x2="600" y2="520" stroke="#cbd5e1" stroke-width="2" />
    <text x="400" y="550" font-family="sans-serif" font-size="18" fill="#94a3b8" text-anchor="middle">TCAS 2570</text>
  </svg>
`);

const makePhoto = (text, color) => createSvgUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="${color}" opacity="0.1" />
    <rect width="800" height="600" fill="none" stroke="${color}" stroke-width="8" opacity="0.5" />
    <rect x="350" y="220" width="100" height="70" rx="8" fill="${color}" opacity="0.7" />
    <circle cx="400" cy="255" r="20" fill="#fff" opacity="0.9" />
    <text x="400" y="380" font-family="sans-serif" font-size="32" font-weight="bold" fill="${color}" text-anchor="middle">${text}</text>
  </svg>
`);

// --- Default Data Adjusted for Science-Math Student ---
const defaultPortfolioData = {
  fullname: 'นายชญาพิพรรธน์ ศรีสุพรรณ',
  school: 'โรงเรียนนารีนุกูล',
  targetFaculty: 'คณะมนุษยศาสตร์และสังคมศาสตร์',
  targetUni: 'มหาวิทยาลัยขอนแก่น',
  coverImage: makePhoto('รูปถ่ายหน้าปก', '#3b82f6'),
  prefaceText: 'แฟ้มสะสมผลงาน (Portfolio) ฉบับนี้ ข้าพเจ้าจัดทำขึ้นเพื่อนำเสนอตัวตนในฐานะนักเรียนสายวิทยาศาสตร์-คณิตศาสตร์ ที่มีความมุ่งมั่นในการผสานทักษะการคิดวิเคราะห์เชิงระบบเข้ากับทักษะทางภาษาศาสตร์\n\nข้าพเจ้าเชื่อว่าในโลกยุคปัจจุบัน ภาษาไม่ใช่เพียงเครื่องมือสื่อสาร แต่เป็นโครงสร้างข้อมูลที่ซับซ้อน ข้าพเจ้าจึงมีความตั้งใจที่จะเข้าศึกษาต่อ ณ มหาวิทยาลัยขอนแก่น เพื่อบ่มเพาะศักยภาพด้านภาษาจีนควบคู่ไปกับกระบวนการคิดเชิงวิทยาศาสตร์เพื่อสร้างสรรค์นวัตกรรมด้านการสื่อสารใหม่ๆ',
  profileImage: makePhoto('รูปโปรไฟล์', '#3b82f6'),
  motto: 'Logic leads the way, Language opens the world.',
  profileText: 'ข้าพเจ้าเป็นนักเรียนสายวิทย์-คณิต ที่มีใจรักในการเป็น "พิธีกร" และการใช้ภาษาจีน ข้าพเจ้าใช้ทักษะการคิดแบบตรรกะ (Logic) จากวิชาวิทยาศาสตร์มาช่วยในการจัดลำดับความคิดในการพูดบนเวที ทำให้การสื่อสารมีความชัดเจนและทรงพลัง ข้าพเจ้ามีความเชี่ยวชาญในการวิเคราะห์ข้อมูลภาษาผ่านมุมมองของคณิตศาสตร์ และมุ่งหวังที่จะเป็นนักวิชาการหรือนักสื่อสารที่สามารถเชื่อมโลกเทคโนโลยีเข้ากับโลกของภาษาได้อย่างไร้รอยต่อ',
  contact: 'โทร: 08x-xxx-xxxx\nอีเมล: Chayapipat.s@mail.com\nFacebook: Chayapipat Srisuphan\nที่อยู่: จังหวัดอุบลราชธานี',
  eduPrimary: 'โรงเรียนอนุบาลอุบลราชธานี (เกรดเฉลี่ย 3.98)',
  eduMiddle: 'โรงเรียนนารีนุกูล (เกรดเฉลี่ย 3.95)',
  eduHigh: 'โรงเรียนนารีนุกูล ห้องเรียนพิเศษวิทยาศาสตร์-คณิตศาสตร์ (SMTE)',
  gpaHigh: '3.92',
  act1Title: 'พิธีกรดำเนินรายการภาคภาษาจีน - นิทรรศการโครงงานวิทยาศาสตร์ระดับภาค',
  act1Desc: 'ทำหน้าที่เป็นพิธีกร 2 ภาษา (ไทย-จีน) ในงานนิทรรศการโครงงานวิทยาศาสตร์ระดับมัธยมศึกษา โดยรับหน้าที่อธิบายแนวคิดของโครงงานด้านดาราศาสตร์และฟิสิกส์เป็นภาษาจีนให้กับคณะศึกษาดูงานจากมณฑลยูนนาน \n\nความสำเร็จ: สามารถถ่ายทอดคำศัพท์เฉพาะทางด้านวิทยาศาสตร์เป็นภาษาจีนได้อย่างแม่นยำ และช่วยให้การแลกเปลี่ยนความรู้ระหว่างสองประเทศเป็นไปได้อย่างมีประสิทธิภาพ ถือเป็นการใช้ความรู้สายวิทย์มาต่อยอดในด้านภาษาอย่างชัดเจน',
  act1Image: makeCert('พิธีกรดีเด่น (ภาษาจีน)', '#f59e0b'),
  act1Image2: makeCert('ตัวแทนนักเรียนแลกเปลี่ยนวัฒนธรรม', '#d97706'),
  act1Image3: makeCert('ผู้ทำคุณประโยชน์ด้านวิชาการ', '#b45309'),
  act2Title: 'เหรียญเงิน โครงงานคณิตศาสตร์ประยุกต์ร่วมกับวัฒนธรรมจีน',
  act2Desc: 'จัดทำโครงงาน "การวิเคราะห์สถิติและความเป็นไปได้ในศิลปะการตัดกระดาษจีน" เพื่อศึกษาความสัมพันธ์ของเรขาคณิตกับการออกแบบลวดลายมงคล โครงงานนี้ได้รับรางวัลเหรียญเงินระดับเขตพื้นที่การศึกษา แสดงถึงความสามารถในการนำทักษะคณิตศาสตร์มาวิเคราะห์ประเด็นทางสังคมศาสตร์และมนุษยศาสตร์',
  act2Image: makeCert('เหรียญเงิน โครงงานคณิตศาสตร์', '#94a3b8'),
  act2Image2: makeCert('รางวัลนวัตกรรมเชิงวัฒนธรรม', '#64748b'),
  act2Image3: makeCert('นำเสนอผลงานวิชาการยอดเยี่ยม', '#475569'),
  act3Title: 'ประธานค่ายวิทยาศาสตร์สัญจรและทูตวัฒนธรรมจีน',
  act3Desc: 'เป็นแกนนำในการจัดค่ายวิทยาศาสตร์ให้กับน้องๆ ในโรงเรียนห่างไกล โดยมีการสอดแทรก "คำศัพท์ภาษาจีนพื้นฐานเกี่ยวกับธรรมชาติ" เข้าไปในบทเรียน เพื่อสร้างแรงบันดาลใจให้เด็กๆ เห็นความสำคัญของทั้งวิชาพื้นฐานและความรู้รอบตัวสากล',
  act3Image: makeCert('ประธานค่ายวิทยาศาสตร์สัญจร', '#10b981'),
  act3Image2: makeCert('ทูตวัฒนธรรมจีนประจำโรงเรียน', '#059669'),
  act3Image3: makeCert('จิตอาสาพัฒนาสังคมยอดเยี่ยม', '#047857'),
  skill1: 'การวิเคราะห์เชิงตรรกะและข้อมูล (Data Analytics): ระดับดี',
  skill2: 'ทักษะภาษาจีน (HSK 5) และภาษาอังกฤษเพื่อการสื่อสาร',
  skill3: 'ทักษะพิธีกรและวาทศิลป์ในที่สาธารณะ (Public Speaking)',
  skill4: 'การเขียนโปรแกรม Python เบื้องต้นสำหรับการประมวลผลภาษา (NLP)',
  cert1Desc: 'สอบผ่านวัดระดับภาษาจีน HSK 5 (คะแนนโดดเด่น)',
  cert2Desc: 'เกียรติบัตรเหรียญเงินโครงงานคณิตศาสตร์ระดับภาค',
  cert3Desc: 'รางวัลชนะเลิศ การกล่าวสุนทรพจน์วิทยาศาสตร์ (Science Speech)',
  cert4Desc: 'ผ่านการอบรมค่ายอัจฉริยภาพทางวิทยาศาสตร์ มข.',
  cert1Img: makeCert('สอบผ่านวัดระดับภาษาจีน HSK 5', '#ef4444'),
  cert2Img: makeCert('เหรียญเงิน โครงงานคณิตศาสตร์', '#64748b'),
  cert3Img: makeCert('ชนะเลิศ สุนทรพจน์วิทยาศาสตร์', '#eab308'),
  cert4Img: makeCert('ค่ายอัจฉริยภาพทางวิทยาศาสตร์ มข.', '#a855f7'),
  sopText: 'ในฐานะนักเรียนสายวิทย์-คณิต ข้าพเจ้ามักจะถูกถามว่าเหตุใดจึงเลือกศึกษาต่อในด้านมนุษยศาสตร์ คำตอบของข้าพเจ้าคือ "ความสมดุล" โลกในอนาคตต้องการนักภาษาศาสตร์ที่เข้าใจโครงสร้างของ Logic และระบบ AI ข้าพเจ้าต้องการนำความถนัดด้านการคิดวิเคราะห์เชิงตัวเลขมาประยุกต์ใช้ในการศึกษาภาษาจีน เพื่อทำความเข้าใจโครงสร้างทางภาษาในระดับที่ลึกซึ้งยิ่งขึ้น มหาวิทยาลัยขอนแก่นคือพื้นที่ที่ให้อิสระทางความคิดและมีสภาพแวดล้อมที่ส่งเสริมการบูรณาการข้ามศาสตร์ ข้าพเจ้ามั่นใจว่าพื้นฐานทางวิทยาศาสตร์จะทำให้ข้าพเจ้าเป็นนิสิตที่มีมุมมองที่แตกต่างและพร้อมจะสร้างสรรค์ผลงานวิจัยด้านมนุษยศาสตร์ที่ทันสมัยและเป็นประโยชน์ต่อสังคม'
};

const STORAGE_KEY = 'portfolio-data';
const PIN_KEY = 'portfolio-pin';

const pagesConfig = [
  { id: 1, title: 'หน้า 1: หน้าปก', icon: <Layout className="text-blue-500"/> },
  { id: 2, title: 'หน้า 2: คำนำ & สารบัญ', icon: <BookOpen className="text-indigo-500"/> },
  { id: 3, title: 'หน้า 3: ประวัติส่วนตัว', icon: <Star className="text-yellow-500"/> },
  { id: 4, title: 'หน้า 4: ประวัติการศึกษา', icon: <Award className="text-emerald-500"/> },
  { id: 5, title: 'หน้า 5: กิจกรรม 1 (วิทย์+ภาษา)', icon: <CheckCircle className="text-red-500"/> },
  { id: 6, title: 'หน้า 6: กิจกรรม 2 (โครงงาน)', icon: <CheckCircle className="text-orange-500"/> },
  { id: 7, title: 'หน้า 7: กิจกรรม 3 (ผู้นำ/อาสา)', icon: <CheckCircle className="text-amber-500"/> },
  { id: 8, title: 'หน้า 8: ทักษะพิเศษ', icon: <Star className="text-purple-500"/> },
  { id: 9, title: 'หน้า 9: เกียรติบัตร', icon: <Award className="text-cyan-500"/> },
  { id: 10, title: 'หน้า 10: ความมุ่งมั่น (SOP)', icon: <Heart className="text-pink-500"/> },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('preview');
  const [editingPage, setEditingPage] = useState(null);
  const [portfolioData, setPortfolioData] = useState(defaultPortfolioData);

  const [savedPin, setSavedPin] = useState('');
  const [editPin, setEditPin] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [passwordInput, setPasswordInput] = useState('');
  const [passError, setPassError] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const [shareMessage, setShareMessage] = useState('');

  // --- Load saved data from localStorage on mount ---
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const mergedData = { ...defaultPortfolioData, ...parsed };
        Object.keys(defaultPortfolioData).forEach(key => {
          if ((key.toLowerCase().includes('image') || key.toLowerCase().includes('img')) && !parsed[key]) {
            mergedData[key] = defaultPortfolioData[key];
          }
        });
        setPortfolioData(mergedData);
      }

      const pin = localStorage.getItem(PIN_KEY) || '';
      setSavedPin(pin);
      setEditPin(pin);
      if (pin !== '') {
        setIsUnlocked(false);
      }
    } catch (error) {
      console.error("Load error:", error);
    }
  }, []);

  // --- Save Data ---
  const saveData = async () => {
    setIsSaving(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
      localStorage.setItem(PIN_KEY, editPin);
      setSavedPin(editPin);
      setSaveMessage('บันทึกสำเร็จ!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      setSaveMessage('เกิดข้อผิดพลาด');
    }
    setIsSaving(false);
  };

  // --- Auto-Save Effect ---
  useEffect(() => {
    if (!isUnlocked) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
        localStorage.setItem(PIN_KEY, savedPin);
      } catch (error) {
        console.error("Auto-save error:", error);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [portfolioData, savedPin, isUnlocked]);

  const handleImageUpload = (e, field) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;
        if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } }
        else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } }
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        setPortfolioData(prev => ({ ...prev, [field]: canvas.toDataURL('image/jpeg', 0.7) }));
      };
    };
  };

  const handleUnlock = () => {
    if (passwordInput === savedPin) {
      setIsUnlocked(true);
      setPassError('');
      setPasswordInput('');
    }
    else {
      setPassError('รหัสผ่านไม่ถูกต้อง โปรดลองอีกครั้ง');
    }
  };

  // --- Render Helpers ---
  const renderInputField = (label, field, isTextArea = false) => (
    <div className="mb-4">
      <label className="block text-sm font-bold text-slate-600 mb-2">{label}</label>
      {isTextArea ? (
        <textarea
          value={portfolioData[field]}
          onChange={e => setPortfolioData({...portfolioData, [field]: e.target.value})}
          className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none min-h-[150px]"
        />
      ) : (
        <input
          type="text"
          value={portfolioData[field]}
          onChange={e => setPortfolioData({...portfolioData, [field]: e.target.value})}
          className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
        />
      )}
    </div>
  );

  const renderImageUploader = (field, label) => (
    <div className="space-y-2">
      <label className="text-sm font-bold text-slate-600">{label}</label>
      <div className="aspect-video bg-slate-100 rounded-lg border-2 border-dashed flex items-center justify-center overflow-hidden relative group">
        {portfolioData[field] ? (
          <img src={portfolioData[field]} className="w-full h-full object-cover" alt={label} />
        ) : (
          <div className="text-center text-slate-400"><ImageIcon className="mx-auto mb-2 opacity-50" /><span>อัปโหลดรูปภาพ</span></div>
        )}
        <input type="file" accept="image/*" onChange={e => handleImageUpload(e, field)} className="absolute inset-0 opacity-0 cursor-pointer" />
      </div>
    </div>
  );

  const renderPageHeader = (num, title) => (
    <div className="border-b-4 border-blue-600 pb-4 mb-8 flex justify-between items-end">
      <h2 className="text-[32px] font-black text-slate-800 tracking-tight uppercase">{title}</h2>
      <div className="text-blue-600 font-bold text-xl opacity-50">PAGE {num < 10 ? `0${num}` : num}</div>
    </div>
  );

  const renderA4ActivityPage = (num, title, actTitle, actDesc, images) => (
    <div className="a4-page bg-white p-[20mm] relative flex flex-col">
      {renderPageHeader(num, title)}
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-blue-800 mb-4">{actTitle}</h3>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="col-span-2 h-[80mm] bg-slate-100 rounded-xl overflow-hidden border shadow-sm relative">
            {images[0] ? <img src={images[0]} className="w-full h-full object-contain bg-white" alt="" /> : <div className="flex items-center justify-center h-full text-slate-300 italic">Certificate 1</div>}
          </div>
          <div className="h-[45mm] bg-slate-100 rounded-xl overflow-hidden border shadow-sm">
            {images[1] ? <img src={images[1]} className="w-full h-full object-contain bg-white" alt="" /> : <div className="flex items-center justify-center h-full text-slate-300">Certificate 2</div>}
          </div>
          <div className="h-[45mm] bg-slate-100 rounded-xl overflow-hidden border shadow-sm">
            {images[2] ? <img src={images[2]} className="w-full h-full object-contain bg-white" alt="" /> : <div className="flex items-center justify-center h-full text-slate-300">Certificate 3</div>}
          </div>
        </div>
        <div className="bg-slate-50 p-6 rounded-xl border-l-8 border-emerald-500 relative">
          <p className="text-slate-700 leading-relaxed text-justify whitespace-pre-wrap font-medium">{actDesc}</p>
        </div>
      </div>
    </div>
  );

  const renderStructureTab = () => {
    if (!isUnlocked) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 max-w-sm w-full text-center">
            <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6"><Lock size={40} className="text-amber-500" /></div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">เข้าสู่โหมดแก้ไขข้อมูล</h2>
            <p className="text-sm text-slate-500 mb-6">กรุณาระบุรหัสผ่านส่วนตัวที่คุณได้ตั้งไว้</p>
            <input type="password" value={passwordInput} onChange={e => setPasswordInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleUnlock()} placeholder="กรอกรหัสผ่าน" className="w-full text-center tracking-widest text-xl px-4 py-3 rounded-xl border border-slate-300 mb-2 focus:ring-2 focus:ring-amber-400 outline-none" />
            {passError && <p className="text-red-500 text-sm">{passError}</p>}
            <button onClick={handleUnlock} className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl mt-4 transition-colors">ยืนยันรหัสผ่าน</button>
          </div>
        </div>
      );
    }

    if (editingPage) {
      return (
        <div className="p-8 max-w-4xl mx-auto pb-32">
          <div className="flex justify-between items-center mb-6">
            <button onClick={() => setEditingPage(null)} className="flex items-center text-slate-500 hover:text-blue-600 font-bold bg-white px-4 py-2 rounded-lg border shadow-sm transition-all"><ArrowLeft size={18} className="mr-2"/> กลับ</button>
            <button onClick={saveData} disabled={isSaving} className={`px-6 py-2 rounded-xl font-bold text-white shadow-sm transition-all ${saveMessage ? 'bg-emerald-500' : 'bg-blue-600 hover:bg-blue-700'}`}>
              <Save size={18} className="inline mr-2" />{isSaving ? 'กำลังบันทึก...' : saveMessage || 'บันทึก'}
            </button>
          </div>
          <div className="bg-white p-8 rounded-2xl border shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-4 flex items-center">{pagesConfig.find(p => p.id === editingPage).icon}<span className="ml-3">{pagesConfig.find(p => p.id === editingPage).title}</span></h2>
            {editingPage === 1 && <div className="space-y-4">{renderInputField("ชื่อ-นามสกุล", "fullname")}{renderInputField("โรงเรียน", "school")}{renderInputField("คณะ", "targetFaculty")}{renderInputField("มหาวิทยาลัย", "targetUni")}{renderImageUploader("coverImage", "รูปหน้าปก")}</div>}
            {editingPage === 2 && renderInputField("คำนำ", "prefaceText", true)}
            {editingPage === 3 && <div className="space-y-4">{renderImageUploader("profileImage", "รูปโปรไฟล์")}{renderInputField("คติประจำใจ", "motto")}{renderInputField("แนะนำตัว", "profileText", true)}{renderInputField("ช่องทางติดต่อ", "contact", true)}</div>}
            {editingPage === 4 && <div className="space-y-4">{renderInputField("ประถมศึกษา", "eduPrimary")}{renderInputField("มัธยมศึกษาตอนต้น", "eduMiddle")}{renderInputField("มัธยมศึกษาตอนปลาย", "eduHigh")}{renderInputField("เกรดเฉลี่ยสะสม (GPAX)", "gpaHigh")}</div>}
            {[5, 6, 7].includes(editingPage) && (() => { const n = editingPage - 4; return (<div className="space-y-4">{renderInputField(`หัวข้อกิจกรรมที่ ${n}`, `act${n}Title`)}{renderInputField("รายละเอียดกิจกรรม", `act${n}Desc`, true)}<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{renderImageUploader(`act${n}Image`, "รูปหลัก (รูป 1)")}{renderImageUploader(`act${n}Image2`, "รูป 2")}{renderImageUploader(`act${n}Image3`, "รูป 3")}</div></div>); })()}
            {editingPage === 8 && <div className="space-y-4">{renderInputField("ทักษะที่ 1", "skill1")}{renderInputField("ทักษะที่ 2", "skill2")}{renderInputField("ทักษะที่ 3", "skill3")}{renderInputField("ทักษะที่ 4", "skill4")}</div>}
            {editingPage === 9 && <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div>{renderInputField("ชื่อเกียรติบัตร 1", "cert1Desc")}{renderImageUploader("cert1Img", "ภาพเกียรติบัตร 1")}</div><div>{renderInputField("ชื่อเกียรติบัตร 2", "cert2Desc")}{renderImageUploader("cert2Img", "ภาพเกียรติบัตร 2")}</div><div>{renderInputField("ชื่อเกียรติบัตร 3", "cert3Desc")}{renderImageUploader("cert3Img", "ภาพเกียรติบัตร 3")}</div><div>{renderInputField("ชื่อเกียรติบัตร 4", "cert4Desc")}{renderImageUploader("cert4Img", "ภาพเกียรติบัตร 4")}</div></div>}
            {editingPage === 10 && renderInputField("Statement of Purpose (SOP)", "sopText", true)}
          </div>
        </div>
      );
    }

    return (
      <div className="p-8 max-w-4xl mx-auto pb-32">
        <div className="flex justify-between items-center mb-8"><div><h2 className="text-3xl font-bold text-slate-800">Portfolio (Sci-Math Style)</h2><p className="text-slate-500 mt-2">ปรับแต่งเนื้อหาให้เข้ากับสายการเรียนของคุณ</p></div><button onClick={saveData} className="px-6 py-2.5 rounded-xl font-bold text-white bg-blue-600 shadow-sm transition-all hover:bg-blue-700"><Save size={18} className="inline mr-2" />บันทึกทั้งหมด</button></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{pagesConfig.map((page) => (<div key={page.id} onClick={() => setEditingPage(page.id)} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 cursor-pointer transition-all flex items-center justify-between group"><div className="flex items-center"><div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">{page.icon}</div><h3 className="font-bold text-slate-700 group-hover:text-blue-700 transition-colors">{page.title}</h3></div><ChevronRight className="text-slate-300 group-hover:text-blue-500" /></div>))}</div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans pl-64">
      <style>{`
        body { font-family: 'Prompt', sans-serif; }
        .a4-page { width: 210mm; min-height: 297mm; background: white; box-shadow: 0 10px 30px rgba(0,0,0,0.1); margin-bottom: 20mm; box-sizing: border-box; overflow: hidden; page-break-after: always; }
        @media print {
          body { background: white !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .no-print { display: none !important; }
          .a4-page { margin: 0 !important; box-shadow: none !important; border: none !important; }
          .pl-64 { padding-left: 0 !important; }
          @page { size: A4; margin: 0; }
        }
      `}</style>

      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col no-print fixed left-0 top-0 bottom-0 z-50 shadow-xl">
        <div className="p-6">
          <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Portfolio: {portfolioData.fullname.split(' ')[0] || 'MyPortfolio'}
          </h1>
          <p className="text-slate-400 text-xs mt-2">Sci-Math to Humanities</p>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button onClick={() => setActiveTab('preview')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'preview' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
            <BookOpen size={20} /><span>พรีวิว / พิมพ์ A4</span>
          </button>
          <button onClick={() => { setActiveTab('structure'); setEditingPage(null); }} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'structure' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
            <Layout size={20} /><span>จัดการข้อมูล 10 หน้า</span>
          </button>

          {/* ระบบตั้งรหัสผ่านสำหรับแก้ไข */}
          {isUnlocked && (
            <div className="pt-6 mt-6 border-t border-slate-700/50">
              <p className="text-xs text-slate-400 mb-2 flex items-center"><Lock size={12} className="mr-1"/> ตั้งรหัสป้องกันการแก้ไข:</p>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={editPin}
                  onChange={e => setEditPin(e.target.value)}
                  placeholder="เว้นว่างถ้าไม่ใช้"
                  className="flex-1 bg-slate-800 text-white text-sm px-3 py-2 rounded-lg border border-slate-600 outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
                />
                <button onClick={saveData} className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-all text-sm font-bold shadow-md">
                  บันทึก
                </button>
              </div>
              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                * หากตั้งไว้ จะต้องใส่รหัสนี้ก่อนเข้าแท็บ <span className="text-slate-300">"จัดการข้อมูล 10 หน้า"</span>
              </p>
            </div>
          )}
        </nav>

        {/* Toast Notification for Sharing */}
        {shareMessage && (
          <div className="absolute bottom-16 left-4 right-4 bg-purple-600 text-white text-sm px-4 py-3 rounded-lg shadow-lg flex items-start">
            <LinkIcon size={16} className="mr-2 mt-0.5 shrink-0" />
            <span>{shareMessage}</span>
          </div>
        )}

        <div className="p-4 border-t border-slate-800 text-center">
          {isUnlocked ? <span className="text-emerald-400 text-xs flex items-center justify-center"><Unlock size={14} className="mr-1"/> โหมดแก้ไขเปิดอยู่</span> : <span className="text-amber-500 text-xs flex items-center justify-center"><Lock size={14} className="mr-1"/> โหมดแก้ไขถูกล็อค</span>}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto min-h-screen no-print">
        {/* Edit Tab */}
        {activeTab === 'structure' && renderStructureTab()}

        {/* Preview & Print Pages */}
        {activeTab === 'preview' && (
          <div className="flex flex-col items-center py-8">
            <button onClick={() => window.print()} className="mb-6 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg flex items-center no-print transition-all"><Printer size={20} className="mr-2"/> พิมพ์ PDF (A4)</button>

            <div className="a4-page bg-slate-900 text-white flex flex-col justify-end p-[20mm] relative overflow-hidden">{portfolioData.coverImage && <img src={portfolioData.coverImage} className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay" alt="" />}<div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div><div className="relative z-10 border-l-4 border-emerald-400 pl-6 mb-10"><h2 className="text-3xl text-emerald-400 font-bold mb-2">PORTFOLIO</h2><h1 className="text-[55px] font-black leading-tight">{portfolioData.fullname}</h1><p className="text-2xl text-blue-200">{portfolioData.school}</p><div className="mt-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 inline-block"><p className="text-emerald-400 font-bold text-xl">{portfolioData.targetFaculty}</p><p className="text-lg">{portfolioData.targetUni}</p></div></div></div>
            <div className="a4-page bg-white p-[20mm] relative">{renderPageHeader(2, "Preface & Content")}<div className="mb-12"><h3 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 inline-block border-blue-500 pb-1">คำนำ</h3><p className="text-slate-600 leading-loose text-justify whitespace-pre-wrap">{portfolioData.prefaceText}</p></div><div><h3 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 inline-block border-blue-500 pb-1">สารบัญ</h3><ul className="space-y-3 text-lg text-slate-700 font-medium">{pagesConfig.slice(2).map((p, i) => (<li key={i} className="flex justify-between border-b border-dashed border-slate-300 pb-1"><span>{p.title.replace(/^หน้า\s+\d+:\s+/, '')}</span> <span className="text-blue-600">0{p.id}</span></li>))}</ul></div></div>
            <div className="a4-page bg-white p-[20mm] relative">{renderPageHeader(3, "Profile")}<div className="grid grid-cols-3 gap-8"><div className="col-span-1"><div className="aspect-[3/4] bg-slate-100 rounded-xl overflow-hidden border shadow-sm">{portfolioData.profileImage ? <img src={portfolioData.profileImage} className="w-full h-full object-cover" alt="" /> : <div className="h-full flex items-center justify-center text-slate-300">Photo</div>}</div><div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm"><h4 className="font-bold text-blue-900 mb-2 underline">CONTACT</h4><p className="whitespace-pre-wrap leading-relaxed">{portfolioData.contact}</p></div></div><div className="col-span-2"><h3 className="text-2xl font-bold text-slate-800 mb-4">About Me (Sci-Math Perspective)</h3><p className="text-slate-600 leading-loose text-justify whitespace-pre-wrap">{portfolioData.profileText}</p><div className="mt-10 p-6 bg-slate-50 rounded-xl border-l-4 border-blue-600 italic text-blue-800 font-medium text-lg">"{portfolioData.motto}"</div></div></div></div>
            <div className="a4-page bg-white p-[20mm] relative">{renderPageHeader(4, "Education")}<div className="space-y-8 mt-10"><div className="flex border-l-4 border-emerald-500 pl-6 relative"><div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-[10px] top-2 border-4 border-white"></div><div><p className="text-sm font-bold text-slate-400 uppercase">Primary School</p><h3 className="text-xl font-bold text-slate-800">{portfolioData.eduPrimary}</h3></div></div><div className="flex border-l-4 border-blue-500 pl-6 relative"><div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[10px] top-2 border-4 border-white"></div><div><p className="text-sm font-bold text-slate-400 uppercase">Junior High School</p><h3 className="text-xl font-bold text-slate-800">{portfolioData.eduMiddle}</h3></div></div><div className="flex border-l-4 border-purple-500 pl-6 relative"><div className="absolute w-4 h-4 bg-purple-500 rounded-full -left-[10px] top-2 border-4 border-white"></div><div><p className="text-sm font-bold text-slate-400 uppercase">Senior High School (SMTE Program)</p><h3 className="text-2xl font-black text-purple-700">{portfolioData.eduHigh}</h3><div className="mt-4 bg-purple-50 inline-block px-6 py-2 rounded-xl border border-purple-200"><span className="text-slate-600 font-bold mr-2">GPAX (High School):</span><span className="text-2xl font-black text-purple-700">{portfolioData.gpaHigh}</span></div></div></div></div></div>
            {renderA4ActivityPage(5, "Highlight: Sci + Lang", portfolioData.act1Title, portfolioData.act1Desc, [portfolioData.act1Image, portfolioData.act1Image2, portfolioData.act1Image3])}
            {renderA4ActivityPage(6, "Academic Projects", portfolioData.act2Title, portfolioData.act2Desc, [portfolioData.act2Image, portfolioData.act2Image2, portfolioData.act2Image3])}
            {renderA4ActivityPage(7, "Leadership & Service", portfolioData.act3Title, portfolioData.act3Desc, [portfolioData.act3Image, portfolioData.act3Image2, portfolioData.act3Image3])}
            <div className="a4-page bg-white p-[20mm] relative">{renderPageHeader(8, "Skills & Competencies")}<div className="grid grid-cols-1 gap-6 mt-10">{[portfolioData.skill1, portfolioData.skill2, portfolioData.skill3, portfolioData.skill4].map((s, i) => (<div key={i} className="bg-slate-50 p-6 rounded-2xl border flex items-center shadow-sm"><div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-6 font-black text-xl">{i+1}</div><p className="text-xl font-medium text-slate-700">{s}</p></div>))}</div></div>
            <div className="a4-page bg-white p-[20mm] relative">{renderPageHeader(9, "Certificates")}<div className="grid grid-cols-2 gap-6">{[{img: portfolioData.cert1Img, d: portfolioData.cert1Desc}, {img: portfolioData.cert2Img, d: portfolioData.cert2Desc}, {img: portfolioData.cert3Img, d: portfolioData.cert3Desc}, {img: portfolioData.cert4Img, d: portfolioData.cert4Desc}].map((c, i) => (<div key={i} className="border rounded-xl p-3 bg-slate-50"><div className="aspect-[4/3] bg-white border rounded-lg mb-3 flex items-center justify-center overflow-hidden">{c.img ? <img src={c.img} className="w-full h-full object-contain bg-white" alt="" /> : <span className="text-slate-300 text-sm italic">Certificate Image {i+1}</span>}</div><p className="text-center font-bold text-slate-700 text-sm leading-tight">{c.d}</p></div>))}</div></div>
            <div className="a4-page bg-white p-[20mm] relative">{renderPageHeader(10, "Statement of Purpose")}<div className="bg-blue-50/50 p-8 rounded-2xl border border-blue-100 mt-8"><h3 className="text-2xl font-bold text-blue-900 mb-6 text-center underline">บทสรุปแห่งความมุ่งมั่น</h3><p className="text-slate-700 leading-loose text-justify whitespace-pre-wrap text-lg indent-8">{portfolioData.sopText}</p><div className="mt-12 text-right"><p className="font-bold text-slate-800">{portfolioData.fullname}</p><p className="text-slate-500 text-sm italic">Candidate</p></div></div></div>
          </div>
        )}
      </div>
    </div>
  );
}
