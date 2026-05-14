import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Waves, 
  Brain, 
  Mic2, 
  Globe, 
  Sparkles, 
  Quote, 
  Heart, 
  Music,
  Zap,
  CheckCircle2,
  XCircle,
  Phone,
  ArrowRight,
  ShieldCheck,
  Star,
  Users
} from 'lucide-react';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 max-sm:px-4 bg-alchemy-cream/80 backdrop-blur-md border-b border-alchemy-bronze/10">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-alchemy-bronze rounded-full flex items-center justify-center text-alchemy-cream shadow-lg shadow-alchemy-bronze/20">
        <Waves size={24} />
      </div>
      <span className="font-serif text-xl tracking-tight font-bold text-alchemy-sandalwood">The Linguistic Alchemy</span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-alchemy-sandalwood/70">
      <a href="#why" className="hover:text-alchemy-copper transition-colors">Tại sao khóa học?</a>
      <a href="#roadmap" className="hover:text-alchemy-copper transition-colors">Lộ trình 13 Tuần</a>
      <button 
        onClick={() => window.location.href = 'tel:0906700677'}
        className="bg-alchemy-sandalwood text-alchemy-cream px-8 py-3 rounded-full hover:bg-alchemy-copper transition-all shadow-md active:scale-95"
      >
        Liên hệ Lê Trường
      </button>
    </div>
  </nav>
);

const WeekCard = ({ number, title, detail, delay }: { number: string, title: string, detail: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="relative flex gap-6 pb-12 last:pb-0"
  >
    <div className="hidden sm:flex flex-col items-center">
      <div className="w-12 h-12 bg-alchemy-copper rounded-full flex items-center justify-center text-alchemy-cream font-bold shrink-0 shadow-lg shadow-alchemy-copper/30">
        {number}
      </div>
      <div className="w-0.5 grow bg-alchemy-copper/20 my-2" />
    </div>
    <div className="glass-morphism p-6 rounded-2xl border-alchemy-bronze/10 hover:border-alchemy-copper/40 transition-all duration-300 grow">
      <div className="flex items-center gap-2 mb-2 sm:hidden">
        <span className="bg-alchemy-copper text-alchemy-cream px-2 py-0.5 rounded text-xs font-bold">Week {number}</span>
      </div>
      <h4 className="text-xl font-serif font-bold text-alchemy-sandalwood mb-2">{title}</h4>
      <p className="text-alchemy-sandalwood/70 text-sm leading-relaxed">{detail}</p>
    </div>
  </motion.div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen relative selection:bg-alchemy-bronze/20 selection:text-alchemy-sandalwood">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-alchemy-copper origin-left z-[60]" style={{ scaleX }} />
      <Navbar />

      {/* --- Section 1: Hero Section --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden">
        <div className="absolute inset-0 wave-pattern opacity-40" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-alchemy-bronze/10 text-alchemy-bronze text-xs font-black tracking-[0.3em] uppercase mb-4 border border-alchemy-bronze/20"
          >
            <Sparkles size={14} className="animate-pulse" />
            The Linguistic Alchemy
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif text-alchemy-sandalwood leading-[1.1] font-black"
          >
            Giả Kim Thuật <br />
            <span className="italic text-alchemy-copper">Ngôn Từ</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-2xl text-alchemy-sage font-serif italic max-w-3xl mx-auto"
          >
            "Sử dụng tiếng Anh như một công cụ khai sáng, dẫn thiền và chữa lành tâm thức toàn cầu."
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8"
          >
            <button 
              onClick={() => window.location.href = 'tel:0906700677'}
              className="group relative px-12 py-6 bg-alchemy-sandalwood text-alchemy-cream rounded-full overflow-hidden transition-all shadow-xl shadow-alchemy-sandalwood/20 hover:-translate-y-1 active:scale-95"
            >
              <span className="relative z-10 font-bold text-lg">Contact Lê Trường - 0906 700 677</span>
              <div className="absolute inset-0 bg-alchemy-bronze translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <div className="flex items-center gap-3 text-alchemy-sage font-bold tracking-widest text-xs uppercase animate-bounce cursor-default">
              Cuộn xuống để khai mở <ArrowRight size={14} className="rotate-90" />
            </div>
          </motion.div>
        </div>

        {/* Ambient Visuals */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10 bg-[radial-gradient(circle,rgba(184,115,51,0.05)_0%,transparent_70%)]" />
      </section>

      {/* --- Section 2: Why/Problem (Eben Pagan Style) --- */}
      <section id="why" className="py-32 px-8 max-sm:px-4 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-12 text-center md:text-left">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif text-alchemy-sandalwood leading-tight">
              Bạn có một món quà tuyệt vời để trao tặng thế giới... <br />
              <span className="text-alchemy-copper italic">Nhưng bạn đang bị nhốt trong một "nhà tù" ngôn ngữ.</span>
            </h2>
            <div className="w-24 h-1 bg-alchemy-copper mx-auto md:mx-0" />
          </div>

          <div className="grid md:grid-cols-1 gap-8 text-lg text-alchemy-sandalwood/80 leading-relaxed font-light">
            <p>
              Bạn là một <strong>NLP Coach</strong> đầy tâm huyết. Bạn là một <strong>Healer</strong> với đôi bàn tay và tần số chuông xoay có thể xoa dịu mọi nỗi đau. Bạn có khả năng dẫn dắt con người trở về với bản thể thuần khiết của họ.
            </p>
            <p className="bg-alchemy-sage/5 p-8 rounded-3xl border-l-4 border-alchemy-sage">
              Nhưng hãy thành thật với chính mình: <strong>Mỗi khi bạn muốn vươn tầm ra quốc tế, mỗi khi bạn muốn kết nối với những khách hàng toàn cầu - ngôn ngữ lại trở thành rào cản lớn nhất.</strong> Bạn cảm thấy mình bị "tắt nghẽn". Bạn không thể diễn tả được những khái niệm tâm linh trừu tượng bằng tiếng Anh một cách có hồn. Bạn sợ mình dùng sai từ, làm mất đi tần số của buổi trị liệu.
            </p>
            <p>
              Thế giới ngoài kia đang khát khao năng lượng của bạn. Họ đang chờ đợi một người dẫn dắt có chiều sâu như bạn. Đừng để tiếng Anh là lý do khiến hàng triệu linh hồn không thể tiếp cận được sự chữa lành mà bạn mang lại.
            </p>
          </div>
        </div>
      </section>

      {/* --- Section 3 & 4: Who it is (not) for --- */}
      <section className="py-24 px-8 max-sm:px-4 bg-alchemy-sage/10 relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Who for */}
          <div className="glass-morphism p-10 rounded-[3rem] border-alchemy-sage/20 space-y-6">
            <div className="w-14 h-14 bg-alchemy-sage rounded-full flex items-center justify-center text-white">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-3xl font-serif text-alchemy-sage">Khóa học này dành cho ai?</h3>
            <ul className="space-y-4">
              {[
                "Chuyên gia NLP Coach muốn mở rộng thị trường quốc tế.",
                "Healer/Người dẫn thiền chuông xoay muốn dẫn dắt bằng tiếng Anh.",
                "Những người làm công việc chữa lành muốn nâng tầm uy tín cá nhân.",
                "Người khao khát sử dụng ngôn ngữ như một công cụ trị liệu tâm thức."
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <Star className="text-alchemy-copper shrink-0 mt-1" size={18} />
                  <span className="text-alchemy-sandalwood/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Who NOT for */}
          <div className="bg-alchemy-sandalwood p-10 rounded-[3rem] text-alchemy-cream space-y-6">
            <div className="w-14 h-14 bg-red-400/20 rounded-full flex items-center justify-center text-red-300">
              <XCircle size={32} />
            </div>
            <h3 className="text-3xl font-serif">Khóa học này KHÔNG dành cho ai?</h3>
            <ul className="space-y-4">
              {[
                "Những người chỉ muốn học ngữ pháp khô khan để đi thi.",
                "Người không có niềm tin vào tâm thức và tiềm thức.",
                "Những người tìm kiếm một khóa học tiếng Anh giao tiếp thông thường.",
                "Người không sẵn sàng cam kết chuyển hóa từ bên trong."
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <XCircle className="text-red-400 shrink-0 mt-1" size={18} />
                  <span className="text-white/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --- Section 5: Roadmap (13 Weeks) --- */}
      <section id="roadmap" className="py-32 px-8 max-sm:px-4 bg-alchemy-cream relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <h2 className="text-5xl font-serif text-alchemy-sandalwood">Lộ trình Giả Kim Thuật <span className="text-alchemy-copper">13 Tuần</span></h2>
            <p className="text-alchemy-sage font-medium tracking-widest uppercase text-sm">Hành trình từ Bản thể đến Toàn cầu</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <WeekCard number="01" title="Khai mở Tâm thức & Từ vựng gốc rễ" detail="Thiết lập tư duy ngôn ngữ mới. Làm chủ các từ vựng cốt lõi về chữa lành và tâm thức (Core Healing Vocab)." delay={0.1} />
            <WeekCard number="02" title="Tần số của Âm thanh & Phát âm chuẩn" detail="Luyện giọng đọc nội lực. Kết nối âm sắc của tiếng Anh với tần số rung động của cơ thể." delay={0.15} />
            <WeekCard number="03" title="Đặt câu hỏi khai vấn NLP" detail="Học cách đặt 'Powerful Questions' chuẩn quốc tế để chạm đến tầng sâu nhất của khách hàng." delay={0.2} />
            <WeekCard number="04" title="Xây dựng kịch bản Dẫn thiền cơ bản" detail="Tự viết và thực hành kịch bản dẫn thiền bằng tiếng Anh đầu tiên của chính bạn." delay={0.25} />
            <WeekCard number="05" title="Nghệ thuật Thôi miên Ngôn từ" detail="Ứng dụng Milton Model patterns để giao tiếp trực tiếp với tiềm thức của đối phương." delay={0.3} />
            <WeekCard number="06" title="Kỹ thuật Pacing & Leading trong tiếng Anh" detail="Nghệ thuật tạo sự đồng cảm và dẫn dắt khách hàng đạt được trạng thái mong muốn." delay={0.35} />
            <WeekCard number="07" title="Giao tiếp với Tiềm thức" detail="Sử dụng ngôn ngữ để phá vỡ những niềm tin giới hạn ngay trong lời nói." delay={0.4} />
            <WeekCard number="08" title="Viết & Kể chuyện chữa lành" detail="Nghệ thuật sử dụng ẩn dụ (Metaphors) và kể chuyện để chữa lành qua tiếng Anh." delay={0.45} />
            <WeekCard number="09" title="Tích hợp Chuông Xoay & Giọng nói" detail="Kết hợp hoàn hảo giữa âm thanh Singing Bowls và tiếng Anh dẫn dắt (The Harmonic Voice)." delay={0.5} />
            <WeekCard number="10" title="Xử lý kháng cự của Khách hàng" detail="Tự tin đối diện và chuyển hóa sự kháng cự của khách hàng bằng tiếng Anh chuyên nghiệp." delay={0.55} />
            <WeekCard number="11" title="Mô phỏng Phiên Trị liệu 1:1" detail="Thực hành trọn vẹn một phiên Healing Session 100% bằng tiếng Anh dưới sự dẫn dắt của Coach." delay={0.6} />
            <WeekCard number="12" title="Xây dựng bài Diễn thuyết Cá nhân" detail="Thiết kế và trình bày bài Keynote Speech về hành trình chuyển hóa của chính bạn." delay={0.65} />
            <WeekCard number="13" title="Tốt nghiệp - Lan tỏa năng lượng" detail="Nâng tầm tầm ảnh hưởng. Sẵn sàng dẫn dắt cộng đồng quốc tế với phiên bản mới." delay={0.7} />
          </div>
        </div>
      </section>

      {/* --- Section 6: Results --- */}
      <section className="py-24 px-8 max-sm:px-4 bg-alchemy-sandalwood text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-5">
           <Waves size={300} />
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif">Sự Chuyển Hóa <br /> <span className="text-alchemy-gold">Bạn Chắc Chắn Sẽ Nhận Được</span></h2>
            <div className="space-y-6">
              {[
                "Tự tin dẫn dắt các phiên dẫn thiền và trị liệu 100% bằng tiếng Anh.",
                "Sở hữu bộ từ vựng chuyên sâu về NLP, Tâm lý và Chữa lành.",
                "Giọng nói tiếng Anh có nội lực, tần số và khả năng thôi miên trị liệu.",
                "Có khả năng coaching 1:1 cho khách hàng quốc tế một cách chuyên nghiệp.",
                "Xây dựng thành công thương hiệu cá nhân ở tầm vóc quốc tế."
              ].map((res, i) => (
                <div key={i} className="flex gap-4 items-center group">
                  <div className="w-8 h-8 rounded-full bg-alchemy-gold/20 flex items-center justify-center text-alchemy-gold group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={18} />
                  </div>
                  <p className="text-lg text-white/80">{res}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-alchemy-copper/10 rounded-full absolute -inset-10 animate-pulse" />
             <img 
               src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=1200" 
               alt="Global Influence" 
               className="relative z-10 w-full h-full object-cover rounded-[4rem] shadow-2xl"
             />
          </div>
        </div>
      </section>

      {/* --- Section 7: Guarantee --- */}
      <section className="py-24 px-8 max-sm:px-4 bg-white">
        <div className="max-w-4xl mx-auto glass-morphism p-12 rounded-[3rem] border-2 border-alchemy-gold/30 text-center space-y-8 shadow-2xl">
          <ShieldCheck size={80} className="mx-auto text-alchemy-copper" />
          <h2 className="text-4xl font-serif text-alchemy-sandalwood">Lời Cam Kết <span className="text-alchemy-copper italic">Rủi Ro Bằng 0</span></h2>
          <p className="text-xl text-alchemy-sandalwood/70 leading-relaxed font-light italic">
            "Tôi tin tưởng tuyệt đối vào giá trị mà lộ trình này mang lại cho sự nghiệp của bạn. Nếu sau 3 tháng nỗ lực cùng tôi, bạn cảm thấy mình không đạt được sự chuyển hóa như mong đợi, tôi cam kết <strong>hoàn trả ngay 50% học phí</strong> mà không đặt bất kỳ câu hỏi nào. Rủi ro của bạn hoàn toàn bằng 0."
          </p>
          <div className="pt-4">
             <p className="font-serif text-2xl text-alchemy-sandalwood">Coach Lê Trường</p>
             <p className="text-alchemy-copper text-xs uppercase tracking-widest font-bold">Chuyên gia Đào tạo Tiếng Anh Tâm thức</p>
          </div>
        </div>
      </section>

      {/* --- Section 8: Final CTA --- */}
      <footer className="py-32 px-8 max-sm:px-4 bg-alchemy-cream border-t border-alchemy-bronze/10 text-center relative overflow-hidden">
        <div className="absolute inset-0 wave-pattern opacity-10 pointer-events-none" />
        <div className="max-w-3xl mx-auto space-y-12 relative z-10">
          <div className="space-y-4">
            <h2 className="text-5xl font-serif text-alchemy-sandalwood">Sẵn sàng để trở thành <br /> <span className="text-alchemy-copper italic">Bậc Thầy Ngôn Từ?</span></h2>
            <p className="text-lg text-alchemy-sandalwood/60">Đừng để năng lượng của bạn bị giới hạn thêm một ngày nào nữa.</p>
          </div>

          <div className="space-y-8">
            <button 
              onClick={() => window.location.href = 'tel:0906700677'}
              className="group px-16 py-8 bg-alchemy-copper text-alchemy-cream rounded-full text-2xl font-bold hover:bg-alchemy-sandalwood transition-all shadow-2xl shadow-alchemy-copper/30 active:scale-95 flex items-center gap-4 mx-auto"
            >
              <Phone size={28} />
              0906 700 677
            </button>
            <p className="text-alchemy-bronze font-bold tracking-widest uppercase text-sm">Liên hệ ngay để nhận lộ trình chi tiết</p>
          </div>

          <div className="pt-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-alchemy-bronze/10">
             <div className="flex items-center gap-2">
               <div className="w-8 h-8 bg-alchemy-bronze rounded-full flex items-center justify-center text-white">
                 <Waves size={16} />
               </div>
               <span className="font-serif text-xl font-bold text-alchemy-sandalwood">Linguistic Alchemy</span>
             </div>
             <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-alchemy-sandalwood/40">
                <a href="#" className="hover:text-alchemy-copper transition-colors">Privacy</a>
                <a href="#" className="hover:text-alchemy-copper transition-colors">Terms</a>
                <p>© 2026 Designed by Coach Lê Trường</p>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
