import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

function reveal(context: gsap.Context, targets: Element[], stagger = 0) {
  if (!targets.length) return;

  gsap.set(targets, { opacity: 0 });
  ScrollTrigger.batch(targets, {
    start: (trigger) => {
      const viewportPoint = stagger ? 0.9 : 0.96;
      const top = trigger.trigger!.getBoundingClientRect().top + window.scrollY;
      // Start footer reveals before the viewport reaches its last scroll position.
      const lastStart = ScrollTrigger.maxScroll(window) - 64;
      return top - window.innerHeight * viewportPoint > lastStart
        ? lastStart
        : `top ${viewportPoint * 100}%`;
    },
    once: true,
    interval: 0.06,
    onEnter: (batch) => context.add(() => {
      gsap.fromTo(batch, {
        y: matchMedia('(max-width: 479.98px)').matches ? 22 : 40,
      }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        stagger,
        clearProps: 'opacity,transform',
      });
    }),
  });
}

function parallax() {
  const defaultStrength = 0.275;
  for (const frame of document.querySelectorAll<HTMLElement>('[data-parallax]')) {
    const photo = frame.querySelector('img');
    const preset = getComputedStyle(frame).getPropertyValue('--parallax-strength');
    const value = Number(frame.dataset.parallax || preset || defaultStrength);
    const strength = Number.isFinite(value) ? Math.min(0.36, Math.max(0, value)) : defaultStrength;
    if (!photo || !strength) continue;

    const travel = strength * 40;
    // Centered scaling adds half the extra height to each edge. Allow for subpixel rounding.
    const scale = 1 + (2 * travel) / 100 + 0.001;
    gsap.fromTo(photo, { y: 0, yPercent: -travel, scale }, {
      yPercent: travel,
      scale,
      ease: 'none',
      scrollTrigger: {
        trigger: frame,
        start: 'clamp(top bottom)',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}

function heroIntro() {
  const hero = document.querySelector('[data-hero-intro]');
  const heading = hero?.querySelector('[data-hero-heading]');
  if (!hero || !heading) return;

  const split = SplitText.create(heading, { type: 'lines', mask: 'lines', reduceWhiteSpace: false });
  const details = [
    ...hero.querySelectorAll('[data-hero-actions] > *'),
    ...hero.querySelectorAll('#header'),
  ];

  gsap.set(split.lines, { yPercent: 110 });
  gsap.set(details, { opacity: 0 });
  gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => split.revert() })
    .to(split.lines, { yPercent: 0, duration: 1, stagger: 0.12 })
    .to(details, { opacity: 1, duration: 0.78, stagger: 0.11, clearProps: 'opacity' }, 0.5);

  return () => split.revert();
}

async function initMotion() {
  const root = document.documentElement;
  const media = gsap.matchMedia();
  await document.fonts.ready;
  let playIntro = root.classList.contains('motion');

  try {
    media.add('(prefers-reduced-motion: no-preference)', (context) => {
      reveal(context, [...document.querySelectorAll('[data-reveal]:not([data-reveal-stagger] > *)')]);
      for (const group of document.querySelectorAll('[data-reveal-stagger]')) {
        reveal(context, [...group.children], 0.12);
      }
      parallax();
      const cleanup = playIntro ? heroIntro() : undefined;
      playIntro = false;
      return cleanup;
    });
  } catch (error) {
    media.revert();
    throw error;
  } finally {
    root.classList.remove('motion');
  }
}

void initMotion();
