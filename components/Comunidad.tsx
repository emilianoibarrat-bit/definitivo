
import React, { useState, useRef } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Film, 
  BarChart2, 
  Smile, 
  Search, 
  MessageCircle, 
  Repeat, 
  Heart, 
  BarChart, 
  MoreHorizontal,
  CheckCircle2,
  Send,
  Plus,
  TrendingUp,
  X,
  Check
} from 'lucide-react';
import { UserProfile } from '../types';

interface CommentData {
  name: string;
  avatar: string;
  content: string;
  time: string;
}

interface PostMedia {
  type: 'photo' | 'gif' | 'poll';
  url?: string;
  pollOptions?: string[];
}

interface PostData {
  id: number;
  avatar: string;
  name: string;
  username: string;
  time: string;
  content: string;
  verified?: boolean;
  replies: number;
  retweets: number;
  likes: number;
  views: string;
  media?: PostMedia;
  exampleComments: CommentData[];
}

interface PostProps extends PostData {
  currentUser: UserProfile;
}

const Post: React.FC<PostProps> = ({ avatar, name, username, time, content, verified, replies, retweets, likes, views, media, exampleComments, currentUser }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isReposted, setIsReposted] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [repostCount, setRepostCount] = useState(retweets);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [localReplies, setLocalReplies] = useState<CommentData[]>([]);
  const [selectedPollOption, setSelectedPollOption] = useState<number | null>(null);

  const toggleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const toggleRepost = () => {
    setIsReposted(!isReposted);
    setRepostCount(isReposted ? repostCount - 1 : repostCount + 1);
  };

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    setLocalReplies([{ name: currentUser.name, avatar: currentUser.avatar, content: commentText, time: 'ahora' }, ...localReplies]);
    setCommentText('');
  };

  return (
    <div className="p-6 border-b border-gray-100 bg-white transition-colors hover:bg-gray-50/30">
      <div className="flex gap-4">
        <div className="flex flex-col items-center">
            <img src={avatar} className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm mb-2" alt={name} />
            {showComments && <div className="w-0.5 flex-1 bg-gray-100 rounded-full my-1"></div>}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-[#0A0E1A] hover:underline cursor-pointer">{name}</span>
              {verified && <CheckCircle2 className="w-4 h-4 text-fintal-green fill-current" />}
              <span className="text-gray-400 text-sm font-medium">{username} · hace {time}</span>
            </div>
            <button className="text-gray-300 hover:text-gray-500 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <p className="text-black leading-relaxed mb-4 font-medium whitespace-pre-wrap">{content}</p>
          
          {/* Post Media Rendering */}
          {media && (
            <div className="mb-4 rounded-3xl overflow-hidden border border-gray-100 bg-gray-50">
              {media.type === 'photo' || media.type === 'gif' ? (
                <img src={media.url} alt="Post content" className="w-full h-auto max-h-[400px] object-cover" />
              ) : media.type === 'poll' ? (
                <div className="p-6 space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Encuesta activa</p>
                  {media.pollOptions?.map((opt, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setSelectedPollOption(idx)}
                      className={`w-full py-4 px-6 border rounded-2xl text-left text-sm font-bold transition-all flex justify-between items-center group relative overflow-hidden ${
                        selectedPollOption === idx 
                          ? 'bg-fintal-green/10 border-fintal-green text-fintal-green' 
                          : 'bg-white border-gray-100 text-black hover:bg-fintal-green/5 hover:border-fintal-green/20'
                      }`}
                    >
                      {selectedPollOption !== null && (
                        <div 
                          className="absolute inset-y-0 left-0 bg-fintal-green/5 transition-all duration-1000" 
                          style={{ width: selectedPollOption === idx ? '65%' : '15%' }}
                        ></div>
                      )}
                      <span className="relative z-10">{opt}</span>
                      <div className="relative z-10 flex items-center gap-3">
                        {selectedPollOption !== null && (
                          <span className="text-[10px] font-black uppercase tracking-widest opacity-60">
                            {selectedPollOption === idx ? '65%' : '15%'}
                          </span>
                        )}
                        {selectedPollOption === idx && <Check size={16} className="text-fintal-green" />}
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          )}

          <div className="flex items-center justify-between text-gray-400 max-w-md select-none mb-4">
            <button 
              onClick={() => setShowComments(!showComments)}
              className={`flex items-center gap-2 transition-all duration-300 group ${showComments ? 'text-fintal-green scale-110' : 'hover:text-fintal-green'}`}
            >
              <div className="p-2 rounded-full group-hover:bg-fintal-green/10">
                <MessageCircle size={18} />
              </div>
              <span className="text-xs font-bold">{replies + exampleComments.length + localReplies.length}</span>
            </button>
            <button 
                onClick={toggleRepost}
                className={`flex items-center gap-2 transition-all group ${isReposted ? 'text-fintal-green scale-110' : 'hover:text-fintal-green'}`}
            >
              <div className="p-2 rounded-full group-hover:bg-fintal-green/10">
                <Repeat size={18} className={isReposted ? 'rotate-180 transition-transform duration-500' : ''} />
              </div>
              <span className="text-xs font-bold">{repostCount}</span>
            </button>
            <button 
              onClick={toggleLike}
              className={`flex items-center gap-2 transition-all group ${isLiked ? 'text-pink-500 scale-110' : 'hover:text-pink-500'}`}
            >
              <div className="p-2 rounded-full group-hover:bg-pink-500/10">
                <Heart size={18} className={isLiked ? 'fill-current animate-pulse' : ''} />
              </div>
              <span className="text-xs font-bold">{likeCount}</span>
            </button>
            <div className="flex items-center gap-2 group cursor-default">
              <div className="p-2 rounded-full group-hover:bg-blue-500/10 transition-colors">
                <BarChart size={18} />
              </div>
              <span className="text-xs font-bold">{views}</span>
            </div>
          </div>

          {showComments && (
            <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="space-y-4">
                {/* Local User Replies */}
                {localReplies.map((r, i) => (
                    <div key={`local-${i}`} className="flex gap-3 animate-in slide-in-from-left-2">
                        <img src={r.avatar} className="w-8 h-8 rounded-full border border-fintal-green/20 flex-shrink-0 object-cover" />
                        <div className="flex-1 bg-white shadow-sm border border-gray-50 rounded-[24px] px-5 py-3">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-black text-xs text-[#0A0E1A]">{r.name}</span>
                                <span className="text-[10px] text-gray-400">{r.time}</span>
                            </div>
                            <p className="text-sm text-black font-medium">{r.content}</p>
                        </div>
                    </div>
                ))}
                {/* Pre-defined Example Comments */}
                {exampleComments.map((r, i) => (
                    <div key={`example-${i}`} className="flex gap-3 animate-in slide-in-from-left-2" style={{ animationDelay: `${i * 100}ms` }}>
                        <img src={r.avatar} className="w-8 h-8 rounded-full border border-gray-100 flex-shrink-0 object-cover" />
                        <div className="flex-1 bg-white shadow-sm border border-gray-100 rounded-[24px] px-5 py-3">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-black text-xs text-[#0A0E1A]">{r.name}</span>
                                <span className="text-[10px] text-gray-400">{r.time}</span>
                            </div>
                            <p className="text-sm text-black font-medium">{r.content}</p>
                        </div>
                    </div>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <img src={currentUser.avatar} className="w-9 h-9 rounded-full ring-2 ring-white shadow-sm flex-shrink-0 object-cover" />
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                    placeholder="Escribe tu opinión experta..." 
                    className="w-full bg-gray-50 border border-gray-100 rounded-full px-6 py-3.5 text-sm font-medium focus:ring-2 focus:ring-fintal-green/20 focus:bg-white transition-all outline-none text-black"
                  />
                  <button 
                    onClick={handleSendComment}
                    className="absolute right-1.5 top-1.5 bottom-1.5 bg-fintal-green text-white px-5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-fintal-green/20 hover:scale-105 transition-all"
                  >
                    Responder
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface ComunidadProps {
  user: UserProfile;
}

const Comunidad: React.FC<ComunidadProps> = ({ user }) => {
  const [postText, setPostText] = useState('');
  const [activePopover, setActivePopover] = useState<'emoji' | 'photo' | 'gif' | 'poll' | null>(null);
  const [attachedMedia, setAttachedMedia] = useState<PostMedia | null>(null);
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const [posts, setPosts] = useState<PostData[]>([
    { 
      id: 1,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      name: "Sofía Macías",
      username: "@sofia_macias",
      time: "2h",
      content: "¡El IPC está en un punto de entrada interesante! Analicen sus stop-loss antes de entrar. 📈 #InversionesMX #BMV",
      verified: true,
      replies: 42,
      retweets: 42,
      likes: 156,
      views: "3.1k",
      exampleComments: [
        { name: "Mariana K.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mariana", content: "Totalmente de acuerdo, la educación es la base. 🚀", time: "1h" },
        { name: "Luis G.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Luis", content: "Justo estaba revisando esto hoy. Muy oportuno!", time: "45m" }
      ]
    },
    { 
      id: 2,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
      name: "Daniel Martínez",
      username: "@dan_finanzas",
      time: "4h",
      content: "Con la última decisión de Banxico, las tasas de CETES se mantienen atractivas. Es momento de amarrar plazos largos (1 año) antes de que empiecen los recortes. 💸 #CETES #AhorroInteligente",
      verified: true,
      replies: 15,
      retweets: 20,
      likes: 89,
      views: "1.8k",
      exampleComments: [
        { name: "Roberto P.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto", content: "Banxico siempre moviendo el mercado. Gracias por el dato.", time: "2h" },
        { name: "Ana Sofia", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana", content: "Cual es la plataforma que recomiendas para CETES?", time: "1h" }
      ]
    },
    { 
      id: 3,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      name: "Elena Vázquez",
      username: "@elena_retiro",
      time: "6h",
      content: "Muchos me preguntan: ¿PPR o AFORE? Mi respuesta siempre es: ¡Ambos! Pero el beneficio fiscal del PPR (Art. 151) es una joya que no deben dejar pasar este año fiscal. 🛡️ #RetiroDigno #SAT",
      verified: true,
      replies: 56,
      retweets: 86,
      likes: 211,
      views: "5.4k",
      exampleComments: [
        { name: "Ricardo Ruiz", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200", content: "La deducción de impuestos es el rendimiento inmediato más grande que existe.", time: "3h" },
        { name: "Carlos J.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos", content: "Justo el PPR que abrí con tu asesoría me salvó el año pasado.", time: "5h" }
      ]
    },
    { 
        id: 4,
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
        name: "Héctor Sosa",
        username: "@hector_invest",
        time: "1h",
        content: "¿En qué planean invertir su fondo de emergencia este trimestre? Las SOFIPOs siguen dando guerra con tasas arriba del 14% anual. 🏦✨",
        verified: true,
        replies: 124,
        retweets: 35,
        likes: 412,
        views: "12.4k",
        media: {
            type: 'poll',
            pollOptions: ["Nu (14.75%)", "Klar (15%)", "Finsus (14.09%)", "Cetes (11.02%)"]
        },
        exampleComments: [
          { name: "Juan M.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juan", content: "Nu por la liquidez 24/7 sin duda.", time: "40m" }
        ]
    },
    { 
        id: 5,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        name: "Mónica Silva",
        username: "@moni_seguros",
        time: "8h",
        content: "Recordatorio amistoso: El seguro de gastos médicos mayores NO es un gasto, es el blindaje de tu patrimonio. Una cirugía de emergencia puede borrar 10 años de ahorros en un día. 🛡️🏥",
        verified: true,
        replies: 28,
        retweets: 54,
        likes: 198,
        views: "4.2k",
        exampleComments: [
          { name: "Laura T.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Laura", content: "Doy fe. Mi apendicitis me habría costado 150k sin seguro.", time: "2h" }
        ]
    },
    { 
        id: 6,
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
        name: "Ricardo Ruiz",
        username: "@crypto_rich",
        time: "30m",
        content: "Bitcoin consolidando en los $60k. Para los que vamos a largo plazo en México, el tipo de cambio USD/MXN está jugando a nuestro favor para acumular más satoshis. 🚀💎 #BitcoinMX",
        verified: true,
        replies: 89,
        retweets: 112,
        likes: 567,
        views: "22k",
        media: {
            type: 'photo',
            url: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=400"
        },
        exampleComments: [
          { name: "Gabo Crypto", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gabo", content: "HODL hasta la luna!", time: "10m" }
        ]
    },
    { 
        id: 7,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
        name: "Javier López",
        username: "@javier_deuda",
        time: "10h",
        content: "Si te llama un despacho de cobranza, recuerda: NO pueden entrar a tu casa sin orden judicial y NO pueden amenazarte. Conoce tus derechos financieros. ⚖️🚫",
        verified: true,
        replies: 215,
        retweets: 430,
        likes: 890,
        views: "45k",
        exampleComments: [
          { name: "Soporte Fintal", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fintal", content: "Excelente recordatorio, Javier. La ley los protege.", time: "5h" }
        ]
    },
    { 
        id: 8,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
        name: "Mariana Silva",
        username: "@mariana_fintech",
        time: "12h",
        content: "La competencia de neobancos en México está increíble. Stori lanzando cuenta con 15% de rendimiento es un win total para los usuarios. ¿Quién se cambia? 💳⚡",
        verified: true,
        replies: 67,
        retweets: 22,
        likes: 145,
        views: "8.9k",
        exampleComments: [
          { name: "User88", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=88", content: "Yo ya pedí mi tarjeta, el proceso fue super rápido.", time: "6h" }
        ]
    },
    { 
        id: 9,
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200",
        name: "Marco Polo",
        username: "@marcopolo_fibras",
        time: "15h",
        content: "FIBRA Monterrey acaba de anunciar distribución. El dividend yield sigue siendo de los más sólidos del mercado inmobiliario mexicano. Renta mensual sin ser casero. 🏢💰",
        verified: true,
        replies: 34,
        retweets: 18,
        likes: 156,
        views: "11.2k",
        media: {
            type: 'gif',
            url: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3h0eXljNndzMHR2ZXVqcWRscW92eWRoanV2bmV3dnd2dHZ2Y3A4eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zy9MaThSVTFkcnBYc0Z5/giphy.gif"
        },
        exampleComments: [
          { name: "Inversionista Pro", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pro", content: "Las FIBRAS son la base de mi portafolio de rentas.", time: "8h" }
        ]
    },
    { 
        id: 10,
        avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=200",
        name: "Dra. Lorena Ruíz",
        username: "@lore_legal",
        time: "1d",
        content: "Pregunta seria: ¿Ya hicieron su testamento? Septiembre es el mes del testamento en México y los descuentos son enormes. No hereden problemas, hereden paz. 📑✍️",
        verified: true,
        replies: 12,
        retweets: 89,
        likes: 245,
        views: "15k",
        exampleComments: [
          { name: "Paty L.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Paty", content: "Justo lo hice la semana pasada. Muy fácil el trámite.", time: "12h" }
        ]
    },
    { 
        id: 11,
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
        name: "Ana Victoria",
        username: "@anavic_startup",
        time: "1d",
        content: "El 75% de las startups en México cierran por mala gestión financiera en los primeros 2 años. Emprendedores: Separen sus finanzas personales de las del negocio desde el DÍA 1. 🚀📉",
        verified: true,
        replies: 45,
        retweets: 120,
        likes: 380,
        views: "25k",
        exampleComments: [
          { name: "Emprendedor99", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=99", content: "Lección aprendida a la mala. Gran consejo.", time: "18h" }
        ]
    },
    { 
        id: 12,
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
        name: "Sofía Macías",
        username: "@sofia_macias",
        time: "2d",
        content: "Diferencia clave: Un deseo es algo que quieres ahora. Una necesidad es algo que requieres para vivir. Dominen sus impulsos y dominarán su cuenta bancaria. 🧠💸",
        verified: true,
        replies: 340,
        retweets: 1200,
        likes: 5400,
        views: "150k",
        exampleComments: [
          { name: "Pequeño Cerdo", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pig", content: "Sabias palabras!", time: "1d" }
        ]
    },
    { 
        id: 13,
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
        name: "Luis González",
        username: "@luis_estratega",
        time: "2d",
        content: "El S&P 500 rompiendo máximos. Para los inversionistas en México que usan el IVVPESO, recuerden que están protegidos contra la volatilidad del peso. 📈🇲🇽 #BolsaMexicana",
        verified: true,
        replies: 56,
        retweets: 34,
        likes: 210,
        views: "18k",
        media: {
            type: 'photo',
            url: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800"
        },
        exampleComments: [
          { name: "TraderMX", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Trader", content: "Excelente análisis del IVVPESO.", time: "1d" }
        ]
    },
    { 
        id: 14,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        name: "Alejandro T.",
        username: "@alex_fibras",
        time: "3h",
        content: "Ojo aquí: El sector de naves industriales está en auge por el Nearshoring. Las FIBRAS industriales como Terrafina o Prologis están en mi radar para este cierre de año. 🏗️📈",
        verified: true,
        replies: 12,
        retweets: 15,
        likes: 94,
        views: "2.5k",
        media: {
            type: 'photo',
            url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
        },
        exampleComments: [
          { name: "RealEstateMX", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Estate", content: "El Nearshoring es la oportunidad de la década.", time: "2h" }
        ]
    },
    { 
        id: 15,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
        name: "Carla Mendoza",
        username: "@carla_ahorro",
        time: "5h",
        content: "Si no sabes por dónde empezar, aplica la regla 50/30/20. 50% necesidades, 30% deseos, 20% ahorro/inversión. ¡Tu yo del futuro te lo agradecerá! 📚💡",
        verified: true,
        replies: 89,
        retweets: 240,
        likes: 1200,
        views: "45k",
        media: {
            type: 'photo',
            url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
        },
        exampleComments: [
          { name: "Novato101", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Novato", content: "Simple y efectivo. ¡Gracias!", time: "4h" }
        ]
    }
  ]);

  const emojis = ['🚀', '📈', '💰', '💎', '🥑', '🇲🇽', '🔥', '📊', '🤝', '🏦', '💹', '🧠', '🛡️', '⚡', '✨'];

  const addEmoji = (emoji: string) => {
    setPostText(prev => prev + emoji);
    setTimeout(() => textAreaRef.current?.focus(), 10);
  };

  const closePopovers = () => setActivePopover(null);

  const handlePost = () => {
    if (!postText.trim() && !attachedMedia) return;
    
    const newPost: PostData = {
      id: Date.now(),
      avatar: user.avatar,
      name: user.name,
      username: user.username,
      time: "ahora",
      content: postText,
      verified: true,
      replies: 0,
      retweets: 0,
      likes: 0,
      views: "0.1k",
      media: attachedMedia || undefined,
      exampleComments: []
    };

    setPosts([newPost, ...posts]);
    setPostText('');
    setAttachedMedia(null);
    setPollOptions(['', '']);
    closePopovers();
  };

  const attachMedia = (type: 'photo' | 'gif', url: string) => {
    setAttachedMedia({ type, url });
    closePopovers();
  };

  const savePoll = () => {
    const validOptions = pollOptions.filter(o => o.trim() !== '');
    if (validOptions.length >= 2) {
      setAttachedMedia({ type: 'poll', pollOptions: validOptions });
      closePopovers();
    }
  };

  const photoExamples = [
    "https://images.unsplash.com/photo-1611974714851-482104331f4e?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400"
  ];

  const gifExamples = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3h0eXljNndzMHR2ZXVqcWRscW92eWRoanV2bmV3dnd2dHZ2Y3A4eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zy9MaThSVTFkcnBYc0Z5/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGh1dnR4bnd0bmV3dnd2dHZ2Y3A4eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zy9rSjd3bmV3dnd2dHZ2Y3A4eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zy9NMVBWVzh6dm52djR6/giphy.gif"
  ];

  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      <div className="flex-1 max-w-3xl border-r border-gray-100 bg-white min-h-screen relative shadow-sm">
        <header className="px-8 py-7 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-xl z-20">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-black text-[#0A0E1A]">Comunidad</h2>
            <div className="w-2.5 h-2.5 rounded-full bg-fintal-green animate-pulse shadow-[0_0_10px_rgba(0,209,60,0.5)]"></div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-fintal-green">
            <Sparkles className="w-6 h-6 fill-current" />
          </button>
        </header>

        {/* Composer */}
        <div className="p-8 border-b-8 border-gray-50 bg-white">
          <div className="flex gap-5">
            <img src={user.avatar} className="w-14 h-14 rounded-full border-2 border-fintal-green shadow-md ring-4 ring-fintal-green/5 object-cover" alt="Me" />
            <div className="flex-1 relative">
              <textarea 
                ref={textAreaRef}
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                placeholder="¿Qué movimientos harás hoy?"
                className="w-full border-none focus:ring-0 text-xl font-medium placeholder:text-gray-300 resize-none min-h-[80px] bg-transparent transition-all text-black"
              />
              
              {/* Attached Media Preview in Composer */}
              {attachedMedia && (
                <div className="mb-4 relative rounded-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95">
                  <button 
                    onClick={() => setAttachedMedia(null)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                  >
                    <X size={16} />
                  </button>
                  {attachedMedia.type === 'photo' || attachedMedia.type === 'gif' ? (
                    <img src={attachedMedia.url} alt="Attached" className="w-full h-40 object-cover" />
                  ) : attachedMedia.type === 'poll' ? (
                    <div className="p-4 bg-gray-50 space-y-2">
                       {attachedMedia.pollOptions?.map((o, i) => (
                         <div key={i} className="py-2 px-4 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-400">
                           {o}
                         </div>
                       ))}
                    </div>
                  ) : null}
                </div>
              )}

              <div className="flex items-center justify-between pt-5 border-t border-gray-50 mt-2">
                <div className="flex items-center gap-2">
                  {/* Photo Popover */}
                  <div className="relative">
                    <button 
                      onClick={() => setActivePopover(activePopover === 'photo' ? null : 'photo')}
                      className={`p-3 rounded-2xl transition-all duration-300 hover:scale-110 ${activePopover === 'photo' ? 'bg-fintal-green/20 text-fintal-green shadow-inner' : 'text-fintal-green hover:bg-fintal-green/5'}`}
                    >
                      <ImageIcon size={22} />
                    </button>
                    {activePopover === 'photo' && (
                      <div className="absolute top-16 left-0 w-[90vw] max-w-sm bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 p-6 z-30 animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-4">
                          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Añadir Gráfico</p>
                          <button onClick={closePopovers} className="p-1 hover:bg-gray-100 rounded-full text-gray-400"><X size={14}/></button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {photoExamples.map((url, i) => (
                              <img 
                                key={i} 
                                src={url} 
                                onClick={() => attachMedia('photo', url)}
                                className="aspect-video bg-gray-50 rounded-2xl object-cover cursor-pointer hover:scale-105 transition-transform border border-gray-50" 
                              />
                            ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* GIF Popover */}
                  <div className="relative">
                    <button 
                      onClick={() => setActivePopover(activePopover === 'gif' ? null : 'gif')}
                      className={`p-3 rounded-2xl transition-all duration-300 hover:scale-110 ${activePopover === 'gif' ? 'bg-fintal-green/20 text-fintal-green shadow-inner' : 'text-fintal-green hover:bg-fintal-green/5'}`}
                    >
                      <Film size={22} />
                    </button>
                    {activePopover === 'gif' && (
                        <div className="absolute top-16 left-0 w-[90vw] max-w-sm bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 p-6 z-30 animate-in fade-in zoom-in-95 duration-200">
                          <div className="flex justify-between items-center mb-4">
                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Giphy Finanzas</p>
                            <button onClick={closePopovers} className="p-1 hover:bg-gray-100 rounded-full text-gray-400"><X size={14}/></button>
                          </div>
                          <div className="grid grid-cols-1 gap-3 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
                            {gifExamples.map((url, i) => (
                              <img 
                                key={i} 
                                src={url} 
                                onClick={() => attachMedia('gif', url)}
                                className="w-full rounded-xl object-cover h-32 cursor-pointer hover:brightness-110 transition-all border border-gray-50" 
                              />
                            ))}
                          </div>
                        </div>
                    )}
                  </div>

                  {/* Poll Popover */}
                  <div className="relative">
                    <button 
                      onClick={() => setActivePopover(activePopover === 'poll' ? null : 'poll')}
                      className={`p-3 rounded-2xl transition-all duration-300 hover:scale-110 ${activePopover === 'poll' ? 'bg-fintal-green/20 text-fintal-green shadow-inner' : 'text-fintal-green hover:bg-fintal-green/5'}`}
                    >
                      <BarChart2 size={22} />
                    </button>
                    {activePopover === 'poll' && (
                        <div className="absolute top-16 left-0 w-[90vw] max-w-xs bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 p-6 z-30 animate-in fade-in zoom-in-95 duration-200">
                          <p className="text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Crear Encuesta</p>
                          <div className="space-y-3 mb-4">
                             {pollOptions.map((opt, i) => (
                               <input 
                                 key={i}
                                 type="text" 
                                 value={opt}
                                 onChange={(e) => {
                                   const newOpts = [...pollOptions];
                                   newOpts[i] = e.target.value;
                                   setPollOptions(newOpts);
                                 }}
                                 placeholder={`Opción ${i + 1}`} 
                                 className="w-full bg-gray-50 border border-gray-100 rounded-xl text-xs py-3 px-4 font-bold focus:ring-2 focus:ring-fintal-green/20 text-black outline-none" 
                               />
                             ))}
                             {pollOptions.length < 4 && (
                               <button 
                                 onClick={() => setPollOptions([...pollOptions, ''])}
                                 className="w-full py-2 text-fintal-green text-[10px] font-black uppercase tracking-widest border border-dashed border-fintal-green/20 rounded-xl hover:bg-fintal-green/5 transition-colors"
                               >
                                 + Añadir Opción
                               </button>
                             )}
                          </div>
                          <button 
                            onClick={savePoll}
                            disabled={pollOptions.filter(o => o.trim() !== '').length < 2}
                            className="w-full py-3 bg-[#0A0E1A] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-black/10 disabled:opacity-30"
                          >
                            Crear Encuesta
                          </button>
                        </div>
                    )}
                  </div>

                  {/* Emoji Popover */}
                  <div className="relative">
                    <button 
                      onClick={() => setActivePopover(activePopover === 'emoji' ? null : 'emoji')}
                      className={`p-3 rounded-2xl transition-all duration-300 hover:scale-110 ${activePopover === 'emoji' ? 'bg-fintal-green/20 text-fintal-green shadow-inner' : 'text-fintal-green hover:bg-fintal-green/5'}`}
                    >
                      <Smile size={22} />
                    </button>
                    {activePopover === 'emoji' && (
                      <div className="absolute top-16 left-0 w-[90vw] max-w-xs bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 p-6 z-30 animate-in fade-in zoom-in-95 duration-200">
                        <p className="text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Emojis</p>
                        <div className="grid grid-cols-5 gap-3">
                          {emojis.map(e => (
                            <button 
                              key={e} 
                              onClick={() => addEmoji(e)}
                              className="text-2xl hover:bg-fintal-green/10 p-2 rounded-xl transition-all hover:scale-125 hover:rotate-6"
                            >
                              {e}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <button 
                  onClick={handlePost}
                  disabled={!postText.trim() && !attachedMedia}
                  className="bg-fintal-green text-white px-10 py-4 rounded-full text-[13px] font-black uppercase tracking-[0.15em] shadow-xl shadow-fintal-green/30 hover:scale-105 transition-all disabled:opacity-30 disabled:hover:scale-100 disabled:shadow-none"
                >
                  Publicar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="divide-y divide-gray-50 overflow-y-auto">
          {posts.map(post => (
            <Post key={post.id} {...post} currentUser={user} />
          ))}
        </div>
      </div>

      <aside className="hidden lg:block w-96 p-10 space-y-10 h-screen sticky top-0 bg-[#F9FAFB]/50 overflow-y-auto">
        <div className="relative group">
          <div className="absolute inset-0 bg-fintal-green/5 blur-3xl translate-y-2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative bg-white rounded-full p-2.5 flex items-center border border-gray-100 shadow-sm focus-within:shadow-md focus-within:ring-2 focus-within:ring-fintal-green/10 transition-all duration-300">
            <div className="pl-6 text-gray-300">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Buscar en FINTAL..." 
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold py-3 px-2 placeholder:text-gray-300 text-black"
            />
          </div>
        </div>

        <div className="bg-white rounded-[48px] border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)] overflow-hidden p-10 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-fintal-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="flex items-center justify-between mb-10 relative z-10">
            <h3 className="text-2xl font-black text-[#0A0E1A]">Tendencias</h3>
            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-300">
                <TrendingUp size={20} />
            </div>
          </div>

          <div className="space-y-10 relative z-10">
            {[
              { tag: '#CETES2025', count: '3.0k menciones', color: 'bg-fintal-green' },
              { tag: '#IBEX_MX', count: '2.1k menciones', color: 'bg-blue-400' },
              { tag: 'Inversión Real', count: '13.7k menciones', color: 'bg-fintal-green' },
              { tag: 'Dolar Hoy', count: '9.6k menciones', color: 'bg-orange-400' },
              { tag: 'Bitcoin MXN', count: '10.8k menciones', color: 'bg-yellow-500' }
            ].map((trend, i) => (
              <div key={i} className="group cursor-pointer hover:translate-x-1 transition-transform">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 mb-2">Mercado Activo</p>
                <h4 className="font-black text-[#0A0E1A] text-lg group-hover:text-fintal-green transition-colors mb-1.5">{trend.tag}</h4>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${trend.color} shadow-sm shadow-black/10`}></div>
                  <p className="text-xs text-gray-400 font-bold">{trend.count}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-10 py-4 bg-gray-50 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-fintal-green/5 hover:text-fintal-green transition-all">
            Ver todas las tendencias
          </button>
        </div>
      </aside>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #EBFBF0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #00D13C;
        }
      `}</style>
    </div>
  );
};

export default Comunidad;
