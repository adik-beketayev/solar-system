import { tr } from '../i18n';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// === Solar System Store ===
interface SolarSystemState {
  selectedPlanet: string | null;
  hoveredPlanet: string | null;
  isAnimating: boolean;
  isPaused: boolean;
  speedMultiplier: number;
  showLabels: boolean;
  showOrbits: boolean;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  setSelectedPlanet: (id: string | null) => void;
  setHoveredPlanet: (id: string | null) => void;
  setIsAnimating: (v: boolean) => void;
  togglePause: () => void;
  setSpeedMultiplier: (v: number) => void;
  toggleLabels: () => void;
  toggleOrbits: () => void;
  setCameraPosition: (pos: [number, number, number]) => void;
  setCameraTarget: (target: [number, number, number]) => void;
}

export const useSolarSystemStore = create<SolarSystemState>((set) => ({
  selectedPlanet: null,
  hoveredPlanet: null,
  isAnimating: false,
  isPaused: false,
  speedMultiplier: 1,
  showLabels: true,
  showOrbits: true,
  cameraPosition: [25, 18, 30],
  cameraTarget: [0, 0, 0],
  setSelectedPlanet: (id) => set({ selectedPlanet: id }),
  setHoveredPlanet: (id) => set({ hoveredPlanet: id }),
  setIsAnimating: (v) => set({ isAnimating: v }),
  togglePause: () => set((s) => ({ isPaused: !s.isPaused })),
  setSpeedMultiplier: (v) => set({ speedMultiplier: v }),
  toggleLabels: () => set((s) => ({ showLabels: !s.showLabels })),
  toggleOrbits: () => set((s) => ({ showOrbits: !s.showOrbits })),
  setCameraPosition: (pos) => set({ cameraPosition: pos }),
  setCameraTarget: (target) => set({ cameraTarget: target }),
}));

// === Cart Store (Mercury) ===
interface CartState {
  items: Array<{ id: number; name: string; price: number; image: string; quantity: number; category: string }>;
  favorites: number[];
  addItem: (item: { id: number; name: string; price: number; image: string; category: string }) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
  clearCart: () => void;
  toggleFavorite: (id: number) => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      favorites: [],
      addItem: (item) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === item.id);
          if (existing) {
            return { items: s.items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)) };
          }
          return { items: [...s.items, { ...item, quantity: 1 }] };
        }),
      removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      updateQuantity: (id, qty) =>
        set((s) => ({
          items: qty <= 0 ? s.items.filter((i) => i.id !== id) : s.items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
        })),
      clearCart: () => set({ items: [] }),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
        })),
      getTotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    { name: 'solar-cart' }
  )
);

// === Course Progress Store (Venus) ===
interface CourseProgressState {
  completedLessons: Record<number, number[]>;
  enrolledCourses: number[];
  markLessonComplete: (courseId: number, lessonId: number) => void;
  enrollCourse: (courseId: number) => void;
  isLessonComplete: (courseId: number, lessonId: number) => boolean;
  getCourseProgress: (courseId: number, totalLessons: number) => number;
}

export const useCourseStore = create<CourseProgressState>()(
  persist(
    (set, get) => ({
      completedLessons: {},
      enrolledCourses: [],
      markLessonComplete: (courseId, lessonId) =>
        set((s) => {
          const current = s.completedLessons[courseId] || [];
          if (current.includes(lessonId)) return s;
          return { completedLessons: { ...s.completedLessons, [courseId]: [...current, lessonId] } };
        }),
      enrollCourse: (courseId) =>
        set((s) => ({
          enrolledCourses: s.enrolledCourses.includes(courseId) ? s.enrolledCourses : [...s.enrolledCourses, courseId],
        })),
      isLessonComplete: (courseId, lessonId) => (get().completedLessons[courseId] || []).includes(lessonId),
      getCourseProgress: (courseId, totalLessons) => {
        const completed = (get().completedLessons[courseId] || []).length;
        return totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
      },
    }),
    { name: 'solar-courses' }
  )
);

// === Streaming Store (Earth) ===
interface StreamingState {
  favorites: number[];
  watchHistory: number[];
  toggleFavorite: (id: number) => void;
  addToHistory: (id: number) => void;
}

export const useStreamingStore = create<StreamingState>()(
  persist(
    (set) => ({
      favorites: [],
      watchHistory: [],
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
        })),
      addToHistory: (id) =>
        set((s) => ({
          watchHistory: [id, ...s.watchHistory.filter((h) => h !== id)].slice(0, 50),
        })),
    }),
    { name: 'solar-streaming' }
  )
);

// === Social Store (Jupiter) ===
interface SocialState {
  likedPosts: number[];
  bookmarkedPosts: number[];
  myPosts: Array<{ id: number; content: string; image?: string; createdAt: string }>;
  toggleLike: (id: number) => void;
  toggleBookmark: (id: number) => void;
  addPost: (content: string, image?: string) => void;
}

export const useSocialStore = create<SocialState>()(
  persist(
    (set) => ({
      likedPosts: [],
      bookmarkedPosts: [],
      myPosts: [],
      toggleLike: (id) =>
        set((s) => ({
          likedPosts: s.likedPosts.includes(id) ? s.likedPosts.filter((p) => p !== id) : [...s.likedPosts, id],
        })),
      toggleBookmark: (id) =>
        set((s) => ({
          bookmarkedPosts: s.bookmarkedPosts.includes(id) ? s.bookmarkedPosts.filter((p) => p !== id) : [...s.bookmarkedPosts, id],
        })),
      addPost: (content, image) =>
        set((s) => ({
          myPosts: [{ id: Date.now(), content, image, createdAt: new Date().toISOString() }, ...s.myPosts],
        })),
    }),
    { name: 'solar-social' }
  )
);

// === Weather Store (Uranus) ===
interface WeatherState {
  unit: 'C' | 'F';
  selectedCity: string;
  toggleUnit: () => void;
  setCity: (city: string) => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  unit: 'C',
  selectedCity: tr("Москва"),
  toggleUnit: () => set((s) => ({ unit: s.unit === 'C' ? 'F' : 'C' })),
  setCity: (city) => set({ selectedCity: city }),
}));

// === Music Store (Neptune) ===
interface MusicState {
  currentTrack: number | null;
  isPlaying: boolean;
  volume: number;
  shuffle: boolean;
  repeat: 'off' | 'all' | 'one';
  queue: number[];
  favorites: number[];
  currentTime: number;
  setCurrentTrack: (id: number | null) => void;
  togglePlay: () => void;
  setVolume: (v: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  setQueue: (ids: number[]) => void;
  toggleFavorite: (id: number) => void;
  setCurrentTime: (t: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
}

export const useMusicStore = create<MusicState>()(
  persist(
    (set, get) => ({
      currentTrack: null,
      isPlaying: false,
      volume: 0.7,
      shuffle: false,
      repeat: 'off',
      queue: [],
      favorites: [],
      currentTime: 0,
      setCurrentTrack: (id) => set({ currentTrack: id, currentTime: 0 }),
      togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
      setVolume: (v) => set({ volume: v }),
      toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
      cycleRepeat: () =>
        set((s) => ({ repeat: s.repeat === 'off' ? 'all' : s.repeat === 'all' ? 'one' : 'off' })),
      setQueue: (ids) => set({ queue: ids }),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
        })),
      setCurrentTime: (t) => set({ currentTime: t }),
      nextTrack: () => {
        const { queue, currentTrack, shuffle, repeat } = get();
        if (queue.length === 0) return;
        const idx = queue.indexOf(currentTrack || 0);
        if (shuffle) {
          const next = queue[Math.floor(Math.random() * queue.length)];
          set({ currentTrack: next, currentTime: 0 });
        } else if (idx < queue.length - 1) {
          set({ currentTrack: queue[idx + 1], currentTime: 0 });
        } else if (repeat === 'all') {
          set({ currentTrack: queue[0], currentTime: 0 });
        }
      },
      prevTrack: () => {
        const { queue, currentTrack } = get();
        if (queue.length === 0) return;
        const idx = queue.indexOf(currentTrack || 0);
        if (idx > 0) {
          set({ currentTrack: queue[idx - 1], currentTime: 0 });
        }
      },
    }),
    { name: 'solar-music', partialize: (s) => ({ favorites: s.favorites, volume: s.volume }) }
  )
);
