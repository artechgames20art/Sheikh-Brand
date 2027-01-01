import { redirect } from 'next/navigation';

// The homepage is the immersive LOAMY-style interactive experience:
// The Vault rail + The Looks stage. The full e-commerce shop remains
// reachable from the experience's navigation menu.
export default function HomePage() {
  redirect('/rail.html');
}
