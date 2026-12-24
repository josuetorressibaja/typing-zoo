import React, { useEffect, useRef } from 'react';
import { PRIVACY_URL } from './DeleteAccount';
import { Language } from '../types';
import { AUTHOR_LINKEDIN, AUTHOR_NAME } from './SiteCredit';
import { Code, Play, X } from 'lucide-react';

const REPO_URL = 'https://github.com/josuetorressibaja/typing-zoo';

interface AboutDialogProps {
  lang: Language;
  totalStages: number;
  onClose: () => void;
  onPlay: () => void;
}

interface Faq {
  question: string;
  answer: React.ReactNode;
}

const authorLink = (
  <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener">
    {AUTHOR_NAME}
  </a>
);

const getFaqs = (lang: Language, stages: number): Faq[] =>
  lang === 'es'
    ? [
        {
          question: '¿Qué es Typing Zoo?',
          answer: (
            <p>
              Un juego en el navegador para aprender a <strong>escribir con los diez dedos</strong> y sin mirar el
              teclado. En vez de repetir ejercicios aburridos, recorres un zoo nivel por nivel y desbloqueas animales.
            </p>
          ),
        },
        {
          question: '¿Para quién es?',
          answer: (
            <p>
              Para quien escribe con dos dedos, para quien ya escribe bien y quiere <strong>más velocidad</strong>, y
              para quien programa. Empieza desde cero: no necesitas saber nada.
            </p>
          ),
        },
        {
          question: '¿Cómo se juega?',
          answer: (
            <>
              <p>Escoges un nivel en el mapa y escribes lo que sale en pantalla. Hay tres tipos:</p>
              <ul>
                <li>
                  <strong>Normal:</strong> escribe con buena precisión, sin reloj.
                </li>
                <li>
                  <strong>Contrarreloj:</strong> termina antes de que se acabe el tiempo.
                </li>
                <li>
                  <strong>Jefe:</strong> cierra el mundo y abre el siguiente, con un animal nuevo.
                </li>
              </ul>
            </>
          ),
        },
        {
          question: '¿Qué voy a aprender?',
          answer: (
            <>
              <p>En {stages} niveles, unas pocas teclas a la vez:</p>
              <ul>
                <li>
                  <strong>Las letras:</strong> fila central, de arriba y de abajo, cada una con su dedo.
                </li>
                <li>
                  <strong>Mayúsculas, tildes, números y símbolos.</strong>
                </li>
                <li>
                  <strong>Ritmo y velocidad:</strong> palabras, frases y textos largos.
                </li>
              </ul>
              <p>También puedes practicar por tu cuenta o repasar solo las teclas que más te cuestan.</p>
            </>
          ),
        },
        {
          question: '¿Tengo que instalar algo o crear una cuenta?',
          answer: (
            <p>
              No. Todo corre en tu navegador y tu progreso se guarda en tu dispositivo. Si quieres seguir en otro,
              puedes <strong>iniciar sesión con Google</strong>. Solo necesitas un teclado físico: en español
              (Latinoamérica o España) o en inglés.
            </p>
          ),
        },
        {
          question: '¿Quién lo hizo?',
          answer: (
            <p>
              Lo creó {authorLink}, egresado en Ciencias de la Computación (énfasis en Ingeniería de Software) de la
              Universidad de Costa Rica (UCR). Es código abierto (MIT): puedes usarlo y mejorarlo.
            </p>
          ),
        },
      ]
    : [
        {
          question: 'What is Typing Zoo?',
          answer: (
            <p>
              A browser game for learning to <strong>type with all ten fingers</strong> without looking at the keyboard.
              Instead of repeating boring drills, you cross a zoo stage by stage and unlock animals.
            </p>
          ),
        },
        {
          question: 'Who is it for?',
          answer: (
            <p>
              For anyone who types with two fingers, anyone who already types well and wants <strong>more speed</strong>,
              and anyone who codes. It starts from zero: you don't need to know anything.
            </p>
          ),
        },
        {
          question: 'How do I play?',
          answer: (
            <>
              <p>You pick a stage on the map and type what is on the screen. There are three types:</p>
              <ul>
                <li>
                  <strong>Standard:</strong> type accurately, with no clock.
                </li>
                <li>
                  <strong>Time trial:</strong> finish before the time runs out.
                </li>
                <li>
                  <strong>Boss:</strong> closes the world and opens the next one, with a new animal.
                </li>
              </ul>
            </>
          ),
        },
        {
          question: 'What will I learn?',
          answer: (
            <>
              <p>Over {stages} stages, a few keys at a time:</p>
              <ul>
                <li>
                  <strong>The letters:</strong> home, top and bottom rows, each key with its finger.
                </li>
                <li>
                  <strong>Capitals, accents, numbers and symbols.</strong>
                </li>
                <li>
                  <strong>Rhythm and speed:</strong> words, sentences and long texts.
                </li>
              </ul>
              <p>You can also practice on your own or review only the keys you struggle with.</p>
            </>
          ),
        },
        {
          question: 'Do I need to install anything or create an account?',
          answer: (
            <p>
              No. Everything runs in your browser and your progress is saved on your device. To continue on another one,
              you can <strong>sign in with Google</strong>. All you need is a physical keyboard: Spanish (Latin America
              or Spain) or US English.
            </p>
          ),
        },
        {
          question: 'Who made it?',
          answer: (
            <p>
              It was created by {authorLink}, a Computer Science Graduating Senior (Software Engineering emphasis) at
              the University of Costa Rica (UCR). It is open source (MIT): you can use it and improve it.
            </p>
          ),
        },
      ];

/** "What is this?": what the game is, who it is for and who made it, opened from the title screen */
export const AboutDialog: React.FC<AboutDialogProps> = ({ lang, totalStages, onClose, onPlay }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="native-modal-dialog about-dialog"
      aria-labelledby="about-dialog-title"
      onClose={onClose}
      // The content fills the dialog, so a click on the dialog itself is on the backdrop
      onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
    >
      <div className="modal-inner">
        <div className="modal-header">
          <h1 id="about-dialog-title">{lang === 'es' ? '¿Qué es esto?' : 'What is this?'}</h1>
          <button
            type="button"
            className="icon-close-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
          >
            <X size={18} />
          </button>
        </div>

        <p className="about-lead">
          {lang === 'es'
            ? 'Todo lo que necesitas saber antes de entrar al zoo, en un minuto.'
            : 'Everything you need to know before you enter the zoo, in one minute.'}
        </p>

        <div className="about-faqs">
          {getFaqs(lang, totalStages).map(({ question, answer }, i) => (
            <article key={question} className="about-faq">
              <h2>
                <span className="about-faq-num" aria-hidden="true">
                  {i + 1}
                </span>
                {question}
              </h2>
              {answer}
            </article>
          ))}
        </div>

        <div className="about-actions">
          <a className="about-repo-link" href={REPO_URL} target="_blank" rel="noopener">
            <Code size={16} />
            {lang === 'es' ? 'Ver el código en GitHub' : 'See the code on GitHub'}
          </a>
          <a className="about-repo-link" href={`${PRIVACY_URL}#${lang}`} target="_blank" rel="noopener">
            {lang === 'es' ? 'Privacidad' : 'Privacy'}
          </a>
          <button type="button" className="btn-primary-play" onClick={onPlay}>
            <Play size={17} fill="currentColor" />
            {lang === 'es' ? 'Entrar al zoo' : 'Enter the zoo'}
          </button>
        </div>
      </div>
    </dialog>
  );
};
