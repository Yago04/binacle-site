import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Animacao() {
  const container = useRef();
  const boxRef = useRef();

  useGSAP(() => {
    // Animação simples: move 360px e rotaciona
    gsap.to(".box", { 
      x: 360, 
      rotation: 360, 
      duration: 2, 
      repeat: -1, 
      yoyo: true 
    });
  }, { scope: container }); // O 'scope' garante que o GSAP só procure seletores dentro desse ref

  return (
    <div ref={container} className="app-container">
      <div className="box" style={{ width: 100, height: 100, background: 'skyblue' }}>
        🚀
      </div>
    </div>
  );
}


