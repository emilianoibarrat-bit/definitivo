
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Star, CheckCircle2, X, Filter } from 'lucide-react';
import BookingModal from './BookingModal';
import { Expert } from '../types';

interface ExplorarProps {
  experts: Expert[];
}

const Explorar: React.FC<ExplorarProps> = ({ experts }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [minRating, setMinRating] = useState<number>(0);
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [selectedExpertForBooking, setSelectedExpertForBooking] = useState<Expert | null>(null);

    // Dynamic Lists for filters
    const allTags = useMemo(() => Array.from(new Set(experts.flatMap(e => e.tags))), [experts]);
    const allRoles = useMemo(() => Array.from(new Set(experts.map(e => e.role))), [experts]);

    const filteredExperts = useMemo(() => {
        return experts.filter(expert => {
            const matchesSearch = 
                expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                expert.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                expert.description.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesTag = selectedTag ? expert.tags.includes(selectedTag) : true;
            const matchesRating = expert.rating >= minRating;
            const matchesRole = selectedRole ? expert.role === selectedRole : true;

            return matchesSearch && matchesTag && matchesRating && matchesRole;
        });
    }, [searchTerm, selectedTag, minRating, selectedRole, experts]);

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedTag(null);
        setMinRating(0);
        setSelectedRole(null);
    };

    return (
        <div className="flex flex-col items-center p-12 bg-[#F9FAFB] min-h-screen animate-in fade-in duration-700">
            <div className="mb-16 text-center">
                <div className="inline-block px-6 py-2 mb-8 rounded-full border border-fintal-green/20 bg-fintal-green/5 text-fintal-green text-[10px] font-black uppercase tracking-[0.2em]">
                    Marketplace de Asesores Pro
                </div>
                <h1 className="text-7xl font-black text-[#0A0E1A] mb-8 tracking-tighter">
                    Encuentra a tu<br />
                    <span className="text-fintal-green italic font-black">Guía Financiero.</span>
                </h1>
                <p className="text-gray-400 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                    Filtra por experiencia, profesión y nivel de estrellas para encontrar al experto ideal para tus metas.
                </p>
            </div>

            {/* Search & Filter Controls */}
            <div className="w-full max-w-4xl space-y-6 mb-12">
                <div className="relative group">
                    <div className="absolute inset-0 bg-black/5 blur-[40px] translate-y-4 scale-[0.9] opacity-20 transition-opacity group-focus-within:opacity-40"></div>
                    <div className="relative bg-white rounded-[32px] p-3 flex items-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 transition-all focus-within:ring-4 focus-within:ring-fintal-green/5">
                        <div className="pl-8 pr-4 text-gray-300">
                            <Search size={24} />
                        </div>
                        <input 
                            type="text" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Busca por nombre, especialidad o palabra clave..."
                            className="flex-1 bg-transparent border-none focus:ring-0 text-xl font-bold placeholder:text-gray-300 text-[#0A0E1A]"
                        />
                        <button 
                            onClick={() => setShowFilters(!showFilters)}
                            className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-all ${showFilters ? 'bg-fintal-green text-white shadow-lg shadow-fintal-green/30' : 'bg-gray-50 text-[#0A0E1A] hover:bg-gray-100'}`}
                        >
                            <SlidersHorizontal size={24} />
                        </button>
                    </div>
                </div>

                {/* Expanded Filter Panel */}
                {showFilters && (
                    <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-xl animate-in slide-in-from-top-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Profession Filter */}
                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-6">Profesión</p>
                                <div className="flex flex-wrap gap-2">
                                    {allRoles.map(role => (
                                        <button 
                                            key={role}
                                            onClick={() => setSelectedRole(selectedRole === role ? null : role)}
                                            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${selectedRole === role ? 'bg-[#0A0E1A] text-white border-transparent' : 'bg-white text-gray-400 border-gray-100 hover:border-fintal-green/30 hover:text-fintal-green'}`}
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Tags / Experience Filter */}
                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-6">Experiencia / Tags</p>
                                <div className="flex flex-wrap gap-2">
                                    {allTags.map(tag => (
                                        <button 
                                            key={tag}
                                            onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                                            className={`px-5 py-2.5 rounded-xl text-[10px] font-black transition-all border ${selectedTag === tag ? 'bg-fintal-green text-white border-transparent' : 'bg-white text-gray-400 border-gray-100 hover:border-fintal-green/30 hover:text-fintal-green'}`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Star Rating Filter */}
                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-6">Nivel de Estrellas</p>
                                <div className="space-y-4">
                                    {[4.5, 4.8, 5.0].map(val => (
                                        <button 
                                            key={val}
                                            onClick={() => setMinRating(minRating === val ? 0 : val)}
                                            className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${minRating === val ? 'bg-fintal-green/5 border-fintal-green/20 text-fintal-green' : 'bg-gray-50 border-transparent text-gray-400'}`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <Star size={16} fill={minRating === val ? "currentColor" : "none"} />
                                                <span className="text-sm font-black">{val === 5.0 ? 'Exclusivo 5.0' : `${val}+ Estrellas`}</span>
                                            </div>
                                            {minRating === val && <div className="w-2 h-2 rounded-full bg-fintal-green"></div>}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-gray-50 flex justify-between items-center">
                            <p className="text-xs font-bold text-gray-400">
                                Mostrando <span className="text-[#0A0E1A] font-black">{filteredExperts.length}</span> asesores certificados
                            </p>
                            <button 
                                onClick={clearFilters}
                                className="text-[10px] font-black uppercase tracking-widest text-fintal-green hover:underline"
                            >
                                Limpiar Filtros
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Experts Grid */}
            <div className="w-full max-w-7xl">
                {filteredExperts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filteredExperts.map((expert) => (
                            <div key={expert.id} className="bg-white rounded-[48px] p-10 border border-gray-50 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.03)] flex flex-col h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="relative">
                                        <img 
                                            src={expert.image} 
                                            alt={expert.name} 
                                            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl transition-transform group-hover:scale-105"
                                        />
                                        <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md">
                                            <CheckCircle2 className="w-6 h-6 text-fintal-green fill-current" />
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center justify-end gap-1.5 mb-1">
                                            <Star className="w-4 h-4 text-orange-400 fill-current" />
                                            <span className="text-lg font-black text-[#0A0E1A]">{expert.rating}</span>
                                        </div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{expert.reviews >= 1000 ? `${(expert.reviews/1000).toFixed(1)}k` : expert.reviews} RESEÑAS</p>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-2xl font-black text-[#0A0E1A] mb-1.5 group-hover:text-fintal-green transition-colors">{expert.name}</h3>
                                    <p className="text-[10px] font-black text-fintal-green uppercase tracking-[0.2em]">{expert.role}</p>
                                </div>

                                <p className="text-gray-400 font-medium text-sm leading-relaxed mb-8 flex-1">
                                    {expert.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-10">
                                    {expert.tags.map(tag => (
                                        <span key={tag} className="px-4 py-2 bg-gray-50 rounded-xl text-[9px] font-black text-[#0A0E1A] tracking-widest border border-gray-100">{tag}</span>
                                    ))}
                                </div>

                                <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
                                    <div>
                                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">TARIFA/HORA</p>
                                        <p className="text-2xl font-black text-[#0A0E1A]">${expert.price} <span className="text-[12px] text-gray-300 ml-1">MXN</span></p>
                                    </div>
                                    <button 
                                        onClick={() => setSelectedExpertForBooking(expert)}
                                        className="bg-[#0A0E1A] text-white px-8 py-4 rounded-[24px] font-black text-[11px] uppercase tracking-widest shadow-xl shadow-black/20 hover:bg-fintal-green transition-all hover:scale-105"
                                    >
                                        Agendar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-[48px] p-24 text-center border border-dashed border-gray-200">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
                            <Filter size={48} />
                        </div>
                        <h3 className="text-3xl font-black text-[#0A0E1A] mb-4">No encontramos coincidencias</h3>
                        <p className="text-gray-400 text-lg mb-10">Intenta ajustar tus filtros o buscar términos más generales.</p>
                        <button 
                            onClick={clearFilters}
                            className="bg-fintal-green text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-fintal-green/20"
                        >
                            Ver todos los expertos
                        </button>
                    </div>
                )}
            </div>

            <BookingModal 
                isOpen={!!selectedExpertForBooking} 
                onClose={() => setSelectedExpertForBooking(null)} 
                expert={selectedExpertForBooking} 
            />
        </div>
    );
};

export default Explorar;
