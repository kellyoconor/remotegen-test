# Generative UI Remote Implementation Plan

## Tech Stack

- React 18 with TypeScript
- Vite for build tooling and PWA setup
- Tailwind CSS for responsive styling
- Framer Motion for smooth mode transitions
- Zustand for lightweight state management
- PWA configuration with service worker

## Project Structure

```
remotegen/
├── public/
│   ├── manifest.json
│   └── icons/
├── src/
│   ├── components/
│   │   ├── FloatingOrb.tsx
│   │   ├── RemoteCore.tsx
│   │   └── modes/
│   │       ├── TVMode.tsx
│   │       ├── SportsMode.tsx
│   │       ├── MusicMode.tsx
│   │       └── GameMode.tsx
│   ├── store/
│   │   └── remoteStore.ts
│   ├── hooks/
│   │   └── useMediaControls.ts
│   ├── types/
│   │   └── index.ts
│   └── App.tsx
```

## Core Components to Build

### 1. Floating Orb Component

- Draggable overlay with touch/mouse support
- Quick action buttons (play/pause, volume)
- Mode switcher menu
- Always-on-top positioning with safe zones
- Collision detection with screen edges

### 2. Remote Core

- Persistent playback controls (play, pause, skip)
- Universal volume slider
- Navigation controls (up, down, left, right, select)
- Mode indicator and quick switcher

### 3. Context Modes

**TV Mode:**

- Show/episode info card
- Timeline scrubber with thumbnail preview
- Caption toggle
- Skip intro button
- Audio/subtitle track selector

**Sports Mode:**

- Live score overlay
- Team logos and stats
- Replay slider (10s/30s back)
- "Watch with friends" bubble (mock social feature)
- Quarter/period indicators

**Music Mode:**

- Album art display (full screen option)
- Circular volume dial
- Track progress ring
- Multi-device output toggle (mock)
- Queue/playlist viewer

**Game Mode:**

- Virtual D-pad/joystick
- Action buttons (A, B, X, Y)
- Latency indicator (simulated)
- Party chat toggle (mock)
- Controller battery status

### 4. State Management

- Current mode (TV/Sports/Music/Game)
- Playback state (playing, paused, stopped)
- Volume level
- Current content metadata (mock data)
- Orb position and visibility

### 5. PWA Configuration

- Service worker for offline capability
- App manifest with theme colors
- Install prompts
- Touch-optimized viewport settings
- Splash screens for mobile

## Mock Data Strategy

- Create mock content data for each mode
- Simulate device connection states
- Mock API responses for content metadata
- Use setTimeout for simulated latency

## Key Features

- Smooth transitions between modes (< 300ms)
- Touch gestures (swipe, drag, pinch)
- Haptic feedback on mobile (Vibration API)
- Responsive layout (mobile-first, scales to tablet)
- Dark mode optimized
- Accessible controls (ARIA labels, keyboard nav)

## Testing Approach

- Test on mobile Chrome/Safari
- Verify PWA installability
- Test orb dragging across different screen sizes
- Validate touch gesture responsiveness
- Check mode switching performance

## To-dos

- [ ] Initialize React + TypeScript + Vite project with PWA plugin and dependencies
- [ ] Create Zustand store for remote state (mode, playback, volume, orb position)
- [ ] Define TypeScript interfaces and create mock data for all four modes
- [ ] Build draggable floating orb component with quick actions
- [ ] Implement persistent remote core with playback and volume controls
- [ ] Build TV mode UI (info card, timeline scrubber, captions, skip intro)
- [ ] Build Sports mode UI (scores, replay slider, stats, social bubble)
- [ ] Build Music mode UI (album art, circular dial, queue, output toggle)
- [ ] Build Game mode UI (virtual joystick, buttons, latency, party chat)
- [ ] Implement smooth animations between modes using Framer Motion
- [ ] Configure PWA manifest, service worker, icons, and mobile optimizations
- [ ] Add touch gestures, haptic feedback, dark mode, and test on mobile devices
