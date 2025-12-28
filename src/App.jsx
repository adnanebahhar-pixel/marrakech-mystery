import React, { useState, useEffect, useRef } from 'react';

// Main App Component
export default function MarrakechMysteryInvitation() {
  const [currentStage, setCurrentStage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [completedPuzzles, setCompletedPuzzles] = useState([]);

  const stages = [
    'intro',
    'puzzle1', // Mosaïque
    'puzzle2', // Cryptogramme
    'puzzle3', // Séquence logique
    'puzzle4', // Coffre-fort
    'puzzle5', // Énigme finale
    'invitation'
  ];

  const handlePuzzleComplete = (puzzleNumber) => {
    setCompletedPuzzles([...completedPuzzles, puzzleNumber]);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentStage(currentStage + 1);
      setIsTransitioning(false);
    }, 1500);
  };

  const startAdventure = () => {
    setShowIntro(false);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentStage(1);
      setIsTransitioning(false);
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <style>{globalStyles}</style>
      
      {/* Animated Background */}
      <div style={styles.backgroundPattern}>
        <div style={styles.geometricOverlay}></div>
        <div style={styles.goldDust}></div>
      </div>

      {/* Progress Indicator */}
      {currentStage > 0 && currentStage < 6 && (
        <ProgressIndicator current={currentStage} total={5} />
      )}

      {/* Transition Overlay */}
      <div style={{
        ...styles.transitionOverlay,
        opacity: isTransitioning ? 1 : 0,
        pointerEvents: isTransitioning ? 'all' : 'none'
      }}>
        <div style={styles.transitionPattern}></div>
        <div style={styles.transitionText}>
          {currentStage < 6 ? '✧ Mystère Suivant ✧' : '✧ Révélation ✧'}
        </div>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {showIntro && <IntroScreen onStart={startAdventure} />}
        {!showIntro && currentStage === 1 && <Puzzle1 onComplete={() => handlePuzzleComplete(1)} />}
        {!showIntro && currentStage === 2 && <Puzzle2 onComplete={() => handlePuzzleComplete(2)} />}
        {!showIntro && currentStage === 3 && <Puzzle3 onComplete={() => handlePuzzleComplete(3)} />}
        {!showIntro && currentStage === 4 && <Puzzle4 onComplete={() => handlePuzzleComplete(4)} />}
        {!showIntro && currentStage === 5 && <Puzzle5 onComplete={() => handlePuzzleComplete(5)} />}
        {!showIntro && currentStage === 6 && <InvitationReveal />}
      </div>
    </div>
  );
}

// ============ INTRO SCREEN ============
function IntroScreen({ onStart }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 300);
  }, []);

  return (
    <div style={{
      ...styles.introContainer,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)'
    }}>
      <div style={styles.introOrnamentTop}>❖ ✦ ❖</div>
      
      <h1 style={styles.mainTitle}>
        <span style={styles.titleLine1}>Les Mystères</span>
        <span style={styles.titleLine2}>de Marrakech</span>
      </h1>
      
      <div style={styles.introSubtitle}>
        Un secret t'attend... si tu oses le découvrir
      </div>
      
      <div style={styles.introDescription}>
        <p style={styles.introParagraph}>
          Cher(e) ami(e), je t'ai préparé quelque chose de spécial.
        </p>
        <p style={styles.introParagraph}>
          Cinq énigmes se dressent entre toi et une invitation mystérieuse. 
          Sauras-tu les résoudre pour découvrir ce qui t'attend le <strong>7 juin 2026</strong> ?
        </p>
      </div>

      <div style={styles.difficultyIndicator}>
        <span style={styles.difficultyItem}>✦</span>
        <span style={styles.difficultyItem}>✦</span>
        <span style={styles.difficultyItem}>✦</span>
        <span style={styles.difficultyItem}>✦</span>
        <span style={styles.difficultyItem}>✦</span>
        <div style={styles.difficultyLabel}>5 Énigmes · Difficulté Croissante</div>
      </div>

      <button style={styles.startButton} onClick={onStart}>
        <span style={styles.buttonText}>Relever le Défi</span>
        <span style={styles.buttonArrow}>→</span>
      </button>

      <div style={styles.introFooter}>
        <span style={styles.introSignature}>— Safia</span>
      </div>

      <div style={styles.introOrnamentBottom}>
        <div style={styles.ornamentLine}></div>
        <span style={styles.ornamentSymbol}>◆</span>
        <div style={styles.ornamentLine}></div>
      </div>
    </div>
  );
}

// ============ PROGRESS INDICATOR ============
function ProgressIndicator({ current, total }) {
  return (
    <div style={styles.progressContainer}>
      <div style={styles.progressLabel}>Énigme {current} sur {total}</div>
      <div style={styles.progressBar}>
        {[...Array(total)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.progressDot,
              backgroundColor: i < current ? '#D4A574' : 'rgba(212, 165, 116, 0.3)',
              transform: i < current ? 'scale(1.2)' : 'scale(1)'
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ============ PUZZLE 1: LES PORTES DU RIAD ============
function Puzzle1({ onComplete }) {
  const [gameState, setGameState] = useState('waiting'); // waiting, showing, playing, success, failed
  const [sequence, setSequence] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [activeSymbol, setActiveSymbol] = useState(null);
  const [level, setLevel] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [particles, setParticles] = useState([]);
  const [showHint, setShowHint] = useState(false);

  const symbols = [
    { id: 0, icon: '✦', name: 'Étoile', color: '#FFD700' },
    { id: 1, icon: '◆', name: 'Diamant', color: '#C84B31' },
    { id: 2, icon: '❋', name: 'Fleur', color: '#1A4D2E' },
    { id: 3, icon: '☽', name: 'Lune', color: '#8B4513' },
    { id: 4, icon: '✧', name: 'Scintille', color: '#D4A574' },
    { id: 5, icon: '◇', name: 'Losange', color: '#4A0E0E' },
  ];

  const targetLevel = 4; // Doit réussir 4 séquences pour ouvrir la porte

  // Générer une nouvelle séquence
  const generateSequence = (len) => {
    const newSeq = [];
    for (let i = 0; i < len + 2; i++) {
      newSeq.push(Math.floor(Math.random() * 6));
    }
    return newSeq;
  };

  // Démarrer le jeu
  const startGame = () => {
    const newSeq = generateSequence(level);
    setSequence(newSeq);
    setPlayerSequence([]);
    setGameState('showing');
    playSequence(newSeq);
  };

  // Jouer la séquence visuellement
  const playSequence = async (seq) => {
    for (let i = 0; i < seq.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setActiveSymbol(seq[i]);
      await new Promise(resolve => setTimeout(resolve, 500));
      setActiveSymbol(null);
    }
    await new Promise(resolve => setTimeout(resolve, 300));
    setGameState('playing');
  };

  // Créer des particules dorées
  const createParticles = (x, y) => {
    const newParticles = [];
    for (let i = 0; i < 12; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: x + (Math.random() - 0.5) * 100,
        y: y + (Math.random() - 0.5) * 100,
        size: Math.random() * 8 + 4,
        duration: Math.random() * 1 + 0.5
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.includes(p)));
    }, 1500);
  };

  // Gérer le clic sur un symbole
  const handleSymbolClick = (symbolId, event) => {
    if (gameState !== 'playing') return;

    const rect = event.currentTarget.getBoundingClientRect();
    createParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);

    setActiveSymbol(symbolId);
    setTimeout(() => setActiveSymbol(null), 200);

    const newPlayerSeq = [...playerSequence, symbolId];
    setPlayerSequence(newPlayerSeq);

    // Vérifier si correct
    const currentIndex = newPlayerSeq.length - 1;
    if (newPlayerSeq[currentIndex] !== sequence[currentIndex]) {
      // Échec
      setGameState('failed');
      setTimeout(() => {
        setGameState('waiting');
        setPlayerSequence([]);
      }, 1500);
      return;
    }

    // Séquence complète ?
    if (newPlayerSeq.length === sequence.length) {
      if (level >= targetLevel) {
        // Victoire finale !
        setGameState('success');
        setIsComplete(true);
        setTimeout(() => {
          setDoorOpen(true);
          setTimeout(onComplete, 2000);
        }, 1000);
      } else {
        // Niveau suivant
        setGameState('success');
        setTimeout(() => {
          setLevel(level + 1);
          setGameState('waiting');
          setPlayerSequence([]);
        }, 1000);
      }
    }
  };

  return (
    <div style={styles.puzzleContainer}>
      <div style={styles.puzzleHeader}>
        <div style={styles.puzzleNumber}>Énigme I</div>
        <h2 style={styles.puzzleTitle}>Les Portes du Riad</h2>
        <p style={styles.puzzleInstruction}>
          Les anciennes portes ne s'ouvrent qu'à ceux qui maîtrisent la séquence sacrée.
          Mémorise l'ordre des symboles, puis reproduis-le.
        </p>
      </div>

      {/* Indicateur de niveau */}
      <div style={styles.levelIndicator}>
        {[...Array(targetLevel)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.levelDot,
              backgroundColor: i < level ? '#D4A574' : 'rgba(212, 165, 116, 0.2)',
              boxShadow: i < level ? '0 0 10px rgba(212, 165, 116, 0.6)' : 'none',
              transform: i === level - 1 ? 'scale(1.3)' : 'scale(1)'
            }}
          />
        ))}
        <span style={styles.levelText}>Niveau {level}/{targetLevel}</span>
      </div>

      {/* La Porte Majestueuse */}
      <div style={styles.doorContainer}>
        <div style={{
          ...styles.doorFrame,
          transform: doorOpen ? 'perspective(1000px) rotateY(-30deg)' : 'perspective(1000px) rotateY(0deg)',
        }}>
          {/* Ornements de la porte */}
          <div style={styles.doorArch}>
            <div style={styles.archPattern}>❖ ✦ ◆ ✦ ❖</div>
          </div>
          
          {/* Grille de symboles */}
          <div style={styles.symbolGrid}>
            {symbols.map((symbol, index) => (
              <div
                key={symbol.id}
                onClick={(e) => handleSymbolClick(symbol.id, e)}
                style={{
                  ...styles.symbolButton,
                  backgroundColor: activeSymbol === symbol.id 
                    ? symbol.color 
                    : 'rgba(0, 0, 0, 0.6)',
                  boxShadow: activeSymbol === symbol.id 
                    ? `0 0 30px ${symbol.color}, 0 0 60px ${symbol.color}40, inset 0 0 20px ${symbol.color}60`
                    : '0 5px 15px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                  transform: activeSymbol === symbol.id ? 'scale(1.15)' : 'scale(1)',
                  cursor: gameState === 'playing' ? 'pointer' : 'default',
                  opacity: gameState === 'showing' && activeSymbol !== symbol.id ? 0.5 : 1,
                }}
              >
                <span style={{
                  ...styles.symbolIcon,
                  color: activeSymbol === symbol.id ? '#fff' : symbol.color,
                  textShadow: activeSymbol === symbol.id 
                    ? '0 0 20px #fff' 
                    : `0 0 10px ${symbol.color}60`,
                }}>
                  {symbol.icon}
                </span>
              </div>
            ))}
          </div>

          {/* Poignée de porte */}
          <div style={styles.doorHandle}>
            <div style={styles.handleRing}>◉</div>
          </div>

          {/* Ornements du bas */}
          <div style={styles.doorBottom}>
            <div style={styles.bottomPattern}>◇ ─── ◆ ─── ◇</div>
          </div>
        </div>

        {/* Particules magiques */}
        {particles.map(particle => (
          <div
            key={particle.id}
            style={{
              position: 'fixed',
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              backgroundColor: '#FFD700',
              borderRadius: '50%',
              pointerEvents: 'none',
              animation: `particleFade ${particle.duration}s ease-out forwards`,
              boxShadow: '0 0 10px #FFD700',
            }}
          />
        ))}

        {/* Lumière derrière la porte ouverte */}
        {doorOpen && (
          <div style={styles.doorLight}>
            <div style={styles.lightRays}></div>
          </div>
        )}
      </div>

      {/* Boutons de contrôle */}
      <div style={styles.controlArea}>
        {gameState === 'waiting' && (
          <button onClick={startGame} style={styles.startSequenceBtn}>
            <span style={styles.btnIcon}>✧</span>
            {level === 1 ? 'Révéler la Séquence' : 'Séquence Suivante'}
            <span style={styles.btnIcon}>✧</span>
          </button>
        )}

        {gameState === 'showing' && (
          <div style={styles.statusMessage}>
            <div style={styles.statusIcon}>👁️</div>
            <span>Observe attentivement...</span>
          </div>
        )}

        {gameState === 'playing' && (
          <div style={styles.statusMessage}>
            <div style={styles.playingIndicator}>
              <span>Reproduis la séquence</span>
              <div style={styles.sequenceProgress}>
                {sequence.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.progressPip,
                      backgroundColor: i < playerSequence.length ? '#D4A574' : 'rgba(255,255,255,0.2)'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {gameState === 'failed' && (
          <div style={styles.failMessage}>
            <span style={styles.failIcon}>✗</span>
            <span>Séquence incorrecte... Réessaie !</span>
          </div>
        )}

        {gameState === 'success' && !isComplete && (
          <div style={styles.levelUpMessage}>
            <span style={styles.successIcon}>✓</span>
            <span>Parfait ! Prépare-toi pour le niveau suivant...</span>
          </div>
        )}
      </div>

      {/* Indice */}
      <button 
        onClick={() => setShowHint(!showHint)} 
        style={styles.hintToggle}
      >
        {showHint ? 'Masquer l\'indice' : 'Besoin d\'aide ?'}
      </button>

      {showHint && (
        <div style={styles.hintBox}>
          <p style={styles.hintText}>
            💡 Concentre-toi sur un symbole à la fois. Chaque niveau ajoute un symbole à la séquence.
            Tu dois réussir {targetLevel} niveaux pour ouvrir la porte.
          </p>
        </div>
      )}

      {isComplete && (
        <div style={styles.successMessage}>
          <span style={styles.successIcon}>✓</span>
          <span>Les portes s'ouvrent sur les mystères de Marrakech...</span>
        </div>
      )}

      <style>{`
        @keyframes particleFade {
          0% { opacity: 1; transform: scale(1) translateY(0); }
          100% { opacity: 0; transform: scale(0) translateY(-50px); }
        }
      `}</style>
    </div>
  );
}

// ============ PUZZLE 2: CRYPTOGRAMME ============
function Puzzle2({ onComplete }) {
  const [input, setInput] = useState('');
  const [hint, setHint] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [shake, setShake] = useState(false);

  const answer = 'ZELLIGE';
  
  // ZELLIGE + 7 = GLSSPNL (décalage César de +7)
  const cryptogram = {
    display: 'GLSSPNL',
    key: 'G→Z, L→E, S→L, P→I, N→G'
  };

  const hints = [
    "Chaque lettre a été décalée de 7 positions vers l'avant dans l'alphabet...",
    "C'est le nom d'un art décoratif marocain traditionnel...",
    "Ces carreaux de mosaïque colorés ornent les murs des riads..."
  ];

  const handleSubmit = () => {
    if (input.toUpperCase() === answer) {
      setIsComplete(true);
      setTimeout(onComplete, 1500);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={styles.puzzleContainer}>
      <div style={styles.puzzleHeader}>
        <div style={styles.puzzleNumber}>Énigme II</div>
        <h2 style={styles.puzzleTitle}>Le Cryptogramme du Souk</h2>
        <p style={styles.puzzleInstruction}>
          Un message chiffré a été découvert dans les ruelles de la médina.
          Décode-le pour continuer ton voyage.
        </p>
      </div>

      <div style={styles.cryptogramBox}>
        <div style={styles.cryptogramLabel}>Message Chiffré</div>
        <div style={styles.cryptogramText}>
          {cryptogram.display.split('').map((letter, i) => (
            <span key={i} style={styles.cryptoLetter}>{letter}</span>
          ))}
        </div>
        <div style={styles.cryptogramHint}>
          César aurait approuvé... recule de 7 pas pour voir clair.
        </div>
      </div>

      <div style={styles.alphabetHelper}>
        <div style={styles.alphabetRow}>
          {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter, i) => (
            <span key={i} style={styles.alphabetLetter}>{letter}</span>
          ))}
        </div>
      </div>

      <div style={{
        ...styles.inputContainer,
        animation: shake ? 'shake 0.5s ease-in-out' : 'none'
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
          placeholder="Ta réponse..."
          style={styles.textInput}
          maxLength={10}
        />
        <button onClick={handleSubmit} style={styles.submitButton}>
          Valider
        </button>
      </div>

      {hint < hints.length && (
        <button 
          onClick={() => setHint(hint + 1)} 
          style={styles.hintButton}
        >
          Indice ({hint + 1}/{hints.length})
        </button>
      )}

      {hint > 0 && (
        <div style={styles.hintBox}>
          {hints.slice(0, hint).map((h, i) => (
            <p key={i} style={styles.hintText}>💡 {h}</p>
          ))}
        </div>
      )}

      {isComplete && (
        <div style={styles.successMessage}>
          <span style={styles.successIcon}>✓</span>
          <span>ZELLIGE ! L'art ancestral te guide...</span>
        </div>
      )}
    </div>
  );
}

// ============ PUZZLE 3: SÉQUENCE LOGIQUE ============
function Puzzle3({ onComplete }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isWrong, setIsWrong] = useState(false);

  // Séquence : 1, 2, 3, 2, 1, 2, 3, ? → La réponse est 2 (descente après 3)
  const sequence = ['☽', '☽☽', '☽☽☽', '☽☽', '☽', '☽☽', '☽☽☽', '?'];
  const options = ['☽', '☽☽', '☽☽☽☽', '☽☽☽'];
  // Index 0 = ☽ (1 lune)
  // Index 1 = ☽☽ (2 lunes) ← BONNE RÉPONSE
  // Index 2 = ☽☽☽☽ (4 lunes)
  // Index 3 = ☽☽☽ (3 lunes)
  const correctAnswerIndex = 1;

  const handleAnswer = (index) => {
    setSelectedAnswer(index);
    if (index === correctAnswerIndex) {
      setIsComplete(true);
      setTimeout(onComplete, 1500);
    } else {
      setIsWrong(true);
      setTimeout(() => {
        setIsWrong(false);
        setSelectedAnswer(null);
      }, 1000);
    }
  };

  return (
    <div style={styles.puzzleContainer}>
      <div style={styles.puzzleHeader}>
        <div style={styles.puzzleNumber}>Énigme III</div>
        <h2 style={styles.puzzleTitle}>Les Phases de la Lune</h2>
        <p style={styles.puzzleInstruction}>
          Les nuits de Marrakech suivent un cycle mystérieux.
          Quelle phase complète cette séquence ?
        </p>
      </div>

      <div style={styles.sequenceContainer}>
        {sequence.map((item, i) => (
          <div
            key={i}
            style={{
              ...styles.sequenceItem,
              backgroundColor: item === '?' ? 'rgba(212, 165, 116, 0.3)' : 'rgba(26, 77, 46, 0.6)',
              border: item === '?' ? '2px dashed #D4A574' : '1px solid rgba(212, 165, 116, 0.3)'
            }}
          >
            <span style={styles.sequenceSymbol}>{item}</span>
          </div>
        ))}
      </div>

      <div style={styles.patternHint}>
        <span style={styles.patternLabel}>Observe le rythme : montée... descente... montée...</span>
      </div>

      <div style={styles.optionsContainer}>
        {options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(i)}
            style={{
              ...styles.optionButton,
              backgroundColor: selectedAnswer === i 
                ? (isWrong ? '#8B0000' : '#1A4D2E')
                : 'rgba(139, 69, 19, 0.4)',
              transform: selectedAnswer === i ? 'scale(1.1)' : 'scale(1)'
            }}
          >
            {option}
          </button>
        ))}
      </div>

      {isComplete && (
        <div style={styles.successMessage}>
          <span style={styles.successIcon}>✓</span>
          <span>Le cycle lunaire t'éclaire le chemin...</span>
        </div>
      )}
    </div>
  );
}

// ============ PUZZLE 4: LE MARCHAND D'ÉPICES ============
function Puzzle4({ onComplete }) {
  const [answer, setAnswer] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [shake, setShake] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  // Safran = 7, Cumin = 3, Menthe = 2
  // Équation finale : Safran + Cumin + Menthe = 7 + 3 + 2 = 12
  const correctAnswer = '12';

  const hints = [
    "Commence par la première équation pour trouver la valeur du Safran...",
    "Safran = 7, maintenant utilise la deuxième équation...",
    "Safran = 7, Cumin = 3, Menthe = 2. Additionne tout !"
  ];

  const handleSubmit = () => {
    if (answer === correctAnswer) {
      setIsComplete(true);
      setTimeout(onComplete, 1500);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={styles.puzzleContainer}>
      <div style={styles.puzzleHeader}>
        <div style={styles.puzzleNumber}>Énigme IV</div>
        <h2 style={styles.puzzleTitle}>Le Marchand d'Épices</h2>
        <p style={styles.puzzleInstruction}>
          Au cœur du souk, un marchand te défie. Trouve la valeur de chaque épice 
          et résous l'équation finale pour continuer ton chemin.
        </p>
      </div>

      <div style={styles.spiceContainer}>
        {/* Équation 1 */}
        <div style={styles.equation}>
          <div style={styles.equationLeft}>
            <span style={styles.spiceIcon}>🌸</span>
            <span style={styles.mathSymbol}>+</span>
            <span style={styles.spiceIcon}>🌸</span>
            <span style={styles.mathSymbol}>+</span>
            <span style={styles.spiceIcon}>🌸</span>
          </div>
          <span style={styles.mathSymbol}>=</span>
          <span style={styles.equationResult}>21</span>
        </div>
        <div style={styles.equationLabel}>Safran + Safran + Safran = 21</div>

        {/* Équation 2 */}
        <div style={styles.equation}>
          <div style={styles.equationLeft}>
            <span style={styles.spiceIcon}>🌸</span>
            <span style={styles.mathSymbol}>+</span>
            <span style={styles.spiceIcon}>🌿</span>
            <span style={styles.mathSymbol}>+</span>
            <span style={styles.spiceIcon}>🌿</span>
          </div>
          <span style={styles.mathSymbol}>=</span>
          <span style={styles.equationResult}>13</span>
        </div>
        <div style={styles.equationLabel}>Safran + Cumin + Cumin = 13</div>

        {/* Équation 3 */}
        <div style={styles.equation}>
          <div style={styles.equationLeft}>
            <span style={styles.spiceIcon}>🌿</span>
            <span style={styles.mathSymbol}>+</span>
            <span style={styles.spiceIcon}>🍃</span>
            <span style={styles.mathSymbol}>+</span>
            <span style={styles.spiceIcon}>🍃</span>
          </div>
          <span style={styles.mathSymbol}>=</span>
          <span style={styles.equationResult}>7</span>
        </div>
        <div style={styles.equationLabel}>Cumin + Menthe + Menthe = 7</div>

        {/* Équation finale */}
        <div style={styles.finalEquation}>
          <div style={styles.equationLeft}>
            <span style={styles.spiceIconLarge}>🌸</span>
            <span style={styles.mathSymbolLarge}>+</span>
            <span style={styles.spiceIconLarge}>🌿</span>
            <span style={styles.mathSymbolLarge}>+</span>
            <span style={styles.spiceIconLarge}>🍃</span>
          </div>
          <span style={styles.mathSymbolLarge}>=</span>
          <span style={styles.equationMystery}>?</span>
        </div>
        <div style={styles.finalEquationLabel}>Safran + Cumin + Menthe = ?</div>
      </div>

      {/* Légende des épices */}
      <div style={styles.spiceLegend}>
        <div style={styles.legendItem2}>
          <span style={styles.legendIcon}>🌸</span>
          <span style={styles.legendText}>Safran</span>
        </div>
        <div style={styles.legendItem2}>
          <span style={styles.legendIcon}>🌿</span>
          <span style={styles.legendText}>Cumin</span>
        </div>
        <div style={styles.legendItem2}>
          <span style={styles.legendIcon}>🍃</span>
          <span style={styles.legendText}>Menthe</span>
        </div>
      </div>

      <div style={{
        ...styles.inputContainer,
        animation: shake ? 'shake 0.5s ease-in-out' : 'none'
      }}>
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ''))}
          placeholder="Ta réponse..."
          style={styles.spiceInput}
          maxLength={3}
        />
        <button onClick={handleSubmit} style={styles.submitButton}>
          Valider
        </button>
      </div>

      {hintsUsed < hints.length && (
        <button 
          onClick={() => setHintsUsed(hintsUsed + 1)} 
          style={styles.hintButton}
        >
          Indice ({hintsUsed + 1}/{hints.length})
        </button>
      )}

      {hintsUsed > 0 && (
        <div style={styles.hintBox}>
          {hints.slice(0, hintsUsed).map((h, i) => (
            <p key={i} style={styles.hintText}>💡 {h}</p>
          ))}
        </div>
      )}

      {isComplete && (
        <div style={styles.successMessage}>
          <span style={styles.successIcon}>✓</span>
          <span>Le marchand te laisse passer avec un sourire...</span>
        </div>
      )}
    </div>
  );
}

// ============ PUZZLE 5: ÉNIGME FINALE ============
function Puzzle5({ onComplete }) {
  const [answer, setAnswer] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [shake, setShake] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  const correctAnswers = ['MARIAGE', 'LE MARIAGE', 'UN MARIAGE', 'WEDDING', 'CELEBRATION', 'CÉLÉBRATION', 'FETE', 'FÊTE'];

  const riddle = {
    line1: "C'est une promesse échangée il y a déjà un an,",
    line2: "Mais la fête attendait le bon moment, le bon plan.",
    line3: "Des amis réunis, des rires, des jeux en pagaille,",
    line4: "À Marrakech enfin, on célèbre sans bataille.",
    line5: "Que fêtons-nous ?"
  };

  const hints = [
    "C'est un événement heureux qu'on célèbre entre amis...",
    "Ça implique des alliances, de l'amour, et parfois du retard...",
    "C'est la raison pour laquelle Safia t'a fait résoudre ces énigmes !"
  ];

  const handleSubmit = () => {
    const normalizedAnswer = answer.toUpperCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const normalizedCorrect = correctAnswers.map(a => a.normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    
    if (normalizedCorrect.includes(normalizedAnswer)) {
      setIsComplete(true);
      setTimeout(onComplete, 2000);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div style={styles.puzzleContainer}>
      <div style={styles.puzzleHeader}>
        <div style={styles.puzzleNumber}>Énigme V</div>
        <h2 style={styles.puzzleTitle}>La Révélation Finale</h2>
        <p style={styles.puzzleInstruction}>
          Une dernière énigme te sépare de la vérité. Écoute bien ces vers...
        </p>
      </div>

      <div style={styles.riddleContainer}>
        <div style={styles.riddleOrnament}>✧ ❖ ✧</div>
        <div style={styles.riddleText}>
          <p style={styles.riddleLine}>{riddle.line1}</p>
          <p style={styles.riddleLine}>{riddle.line2}</p>
          <p style={styles.riddleLine}>{riddle.line3}</p>
          <p style={styles.riddleLine}>{riddle.line4}</p>
          <p style={styles.riddleQuestion}>{riddle.line5}</p>
        </div>
        <div style={styles.riddleOrnament}>✧ ❖ ✧</div>
      </div>

      <div style={{
        ...styles.inputContainer,
        animation: shake ? 'shake 0.5s ease-in-out' : 'none'
      }}>
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Écris ta réponse..."
          style={styles.finalInput}
        />
        <button onClick={handleSubmit} style={styles.finalSubmitButton}>
          Révéler le Secret
        </button>
      </div>

      {hintsUsed < hints.length && (
        <button 
          onClick={() => setHintsUsed(hintsUsed + 1)} 
          style={styles.hintButton}
        >
          Besoin d'aide ? ({hintsUsed}/{hints.length})
        </button>
      )}

      {hintsUsed > 0 && (
        <div style={styles.hintBox}>
          {hints.slice(0, hintsUsed).map((h, i) => (
            <p key={i} style={styles.hintText}>💫 {h}</p>
          ))}
        </div>
      )}

      {isComplete && (
        <div style={styles.grandReveal}>
          <div style={styles.revealGlow}></div>
          <span style={styles.revealIcon}>🎉</span>
          <span style={styles.revealText}>MON MARIAGE !</span>
          <span style={styles.revealSubtext}>Prépare-toi pour la grande révélation...</span>
        </div>
      )}
    </div>
  );
}

// ============ INVITATION REVEAL ============
function InvitationReveal() {
  const [showStory, setShowStory] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showProgram, setShowProgram] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowStory(true), 800);
    setTimeout(() => setShowDetails(true), 1800);
    setTimeout(() => setShowProgram(true), 2800);
    setTimeout(() => setShowForm(true), 3600);
  }, []);

  return (
    <div style={styles.invitationContainer}>
      <div style={styles.confettiContainer}>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.confetti,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              backgroundColor: ['#D4A574', '#C84B31', '#1A4D2E', '#FFD700', '#8B4513'][Math.floor(Math.random() * 5)]
            }}
          />
        ))}
      </div>

      <div style={styles.invitationCard}>
        <div style={styles.cardOrnamentTop}>
          <span style={styles.ornamentStar}>✦</span>
          <div style={styles.ornamentLineGold}></div>
          <span style={styles.ornamentDiamond}>◆</span>
          <div style={styles.ornamentLineGold}></div>
          <span style={styles.ornamentStar}>✦</span>
        </div>

        <div style={styles.congratsText}>
          🎉 Bravo ! Tu as résolu toutes les énigmes ! 🎉
        </div>

        <h1 style={styles.invitationTitle}>Tu es invité(e) !</h1>
        
        <div style={styles.invitationSubtitle}>
          à une journée de folie pour célébrer (enfin !) mon mariage
        </div>

        {showStory && (
          <div style={{
            ...styles.storySection,
            opacity: showStory ? 1 : 0,
            transform: showStory ? 'translateY(0)' : 'translateY(20px)'
          }}>
            <div style={styles.storyBox}>
              <div style={styles.storyEmoji}>💍✈️🇹🇷🇲🇦</div>
              <p style={styles.storyText}>
                Tu le sais peut-être... <strong>je me suis mariée il y a un an !</strong>
              </p>
              <p style={styles.storyText}>
                Mais entre le départ express pour la Turquie pour le travail et mon installation au Maroc dans la foulée, 
                je n'ai jamais eu l'occasion de célébrer ça avec les gens qui comptent pour moi.
              </p>
              <p style={styles.storyTextHighlight}>
                Alors cette fois, c'est décidé : je marque le coup avec vous ! 🎊
              </p>
            </div>
          </div>
        )}

        <div style={styles.dateBox}>
          <div style={styles.dateLabel}>Rendez-vous le</div>
          <div style={styles.dateMain}>7 JUIN 2026</div>
          <div style={styles.dateLocation}>📍 Marrakech, Maroc</div>
        </div>

        {showDetails && (
          <div style={{
            ...styles.detailsSection,
            opacity: showDetails ? 1 : 0,
            transform: showDetails ? 'translateY(0)' : 'translateY(20px)'
          }}>
            <h2 style={styles.sectionTitle}>Le Programme</h2>
            
            <div style={styles.programGrid}>
              <div style={styles.programItem}>
                <div style={styles.programIcon}>🥐</div>
                <div style={styles.programTime}>10h00</div>
                <div style={styles.programTitle}>Brunch</div>
                <div style={styles.programDesc}>
                  On commence en douceur chez moi avec un petit-déjeuner festif
                </div>
              </div>

              <div style={styles.programItem}>
                <div style={styles.programIcon}>🗺️</div>
                <div style={styles.programTime}>13h00</div>
                <div style={styles.programTitle}>Chasse au Trésor</div>
                <div style={styles.programDesc}>
                  Aventure par équipes dans les ruelles de Marrakech — prépare-toi à en découdre !
                </div>
              </div>

              <div style={styles.programItem}>
                <div style={styles.programIcon}>🌊</div>
                <div style={styles.programTime}>16h00</div>
                <div style={styles.programTitle}>Activité Nautique</div>
                <div style={styles.programDesc}>
                  Du fun aquatique pour se rafraîchir après l'aventure
                </div>
              </div>

              <div style={styles.programItem}>
                <div style={styles.programIcon}>🍽️</div>
                <div style={styles.programTime}>20h00</div>
                <div style={styles.programTitle}>Dîner</div>
                <div style={styles.programDesc}>
                  On clôture en beauté chez moi autour d'un bon repas tous ensemble
                </div>
              </div>
            </div>

            <div style={styles.costsNote}>
              <div style={styles.costsIcon}>💡</div>
              <div style={styles.costsText}>
                <strong>Petit rappel pratique :</strong> Le billet d'avion, le logement et l'activité aquatique seront à ta charge. 
                Pour le reste, je m'occupe de tout ! 🎁
              </div>
            </div>
          </div>
        )}

        {showProgram && (
          <div style={{
            ...styles.messageSection,
            opacity: showProgram ? 1 : 0,
            transform: showProgram ? 'translateY(0)' : 'translateY(20px)'
          }}>
            <div style={styles.personalMessage}>
              <p style={styles.messageIntro}>
                Mon cher(e) ami(e),
              </p>
              <p>
                Ta présence compterait énormément pour moi. Cette journée, c'est ma façon de 
                rattraper le temps perdu et de partager ce bonheur avec toi.
              </p>
              <p>
                Pas de chichi, pas de protocole — juste une journée de jeux, de rires, 
                et de bons moments ensemble. 
              </p>
              <p style={styles.signature}>
                J'ai hâte de te voir !<br/>
                <span style={styles.signatureName}>Safia 💕</span>
              </p>
            </div>
          </div>
        )}

        {showForm && (
          <div style={{
            ...styles.formSection,
            opacity: showForm ? 1 : 0,
            transform: showForm ? 'translateY(0)' : 'translateY(20px)'
          }}>
            <h3 style={styles.formTitle}>Alors, tu viens ?</h3>
            <p style={styles.formSubtitle}>Dis-moi si je peux compter sur toi ! 👇</p>
            <div style={styles.formContainer}>
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSexby0Vy_qlHGLiWAXJH6HSNunLcUDH8bU0vXb68OQPUSnpGQ/viewform?embedded=true"
                style={styles.googleForm}
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
              >
                Chargement...
              </iframe>
            </div>
            <p style={styles.formNote}>
              Ou clique ici pour ouvrir le formulaire : 
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSexby0Vy_qlHGLiWAXJH6HSNunLcUDH8bU0vXb68OQPUSnpGQ/viewform" 
                target="_blank" 
                rel="noopener noreferrer"
                style={styles.formLink}
              >
                Formulaire de réponse
              </a>
            </p>
          </div>
        )}

        <div style={styles.cardOrnamentBottom}>
          <div style={styles.ornamentPattern}>
            ◇ ✦ ◆ ✦ ◇
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ STYLES ============
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Cinzel:wght@400;600;700&family=Nunito:wght@300;400;600&display=swap');
  
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
  }

  body {
    overflow-x: hidden;
    -webkit-tap-highlight-color: transparent;
  }

  input, button {
    font-size: 16px; /* Prevent zoom on iOS */
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }

  @keyframes confettiFall {
    0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }

  @keyframes glow {
    0%, 100% { box-shadow: 0 0 20px rgba(212, 165, 116, 0.5); }
    50% { box-shadow: 0 0 40px rgba(212, 165, 116, 0.8); }
  }

  @keyframes revealGlow {
    0% { transform: scale(0); opacity: 0; }
    50% { transform: scale(1.5); opacity: 0.5; }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes patternMove {
    0% { background-position: 0 0; }
    100% { background-position: 100px 100px; }
  }

  /* Responsive breakpoints */
  @media (max-width: 480px) {
    html { font-size: 14px; }
  }

  @media (min-width: 1200px) {
    html { font-size: 18px; }
  }
`;

const styles = {
  container: {
    minHeight: '100vh',
    width: '100%',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Nunito', sans-serif",
  },

  backgroundPattern: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30L30 0z' fill='none' stroke='%23D4A574' stroke-width='1'/%3E%3C/svg%3E")`,
    backgroundSize: 'clamp(40px, 8vw, 60px) clamp(40px, 8vw, 60px)',
    animation: 'patternMove 20s linear infinite',
  },

  geometricOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 20% 80%, rgba(200, 75, 49, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(26, 77, 46, 0.1) 0%, transparent 50%)',
  },

  goldDust: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(212, 165, 116, 0.05) 0%, transparent 70%)',
  },

  content: {
    position: 'relative',
    zIndex: 10,
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'clamp(10px, 3vw, 20px)',
  },

  transitionOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, #1a1a2e 0%, #2d1f3d 50%, #1a1a2e 100%)',
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.8s ease-in-out',
  },

  transitionPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L80 40L40 80L0 40L40 0z' fill='none' stroke='%23D4A574' stroke-width='0.5'/%3E%3C/svg%3E")`,
    backgroundSize: '80px 80px',
    opacity: 0.2,
  },

  transitionText: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(16px, 4vw, 24px)',
    color: '#D4A574',
    letterSpacing: 'clamp(4px, 2vw, 8px)',
    animation: 'pulse 1.5s ease-in-out infinite',
    textAlign: 'center',
    padding: '0 20px',
  },

  // Intro Screen
  introContainer: {
    textAlign: 'center',
    maxWidth: '600px',
    width: '100%',
    padding: 'clamp(20px, 5vw, 40px)',
    transition: 'all 1s ease-out',
  },

  introOrnamentTop: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(16px, 4vw, 24px)',
    color: '#D4A574',
    marginBottom: 'clamp(15px, 4vw, 30px)',
    letterSpacing: 'clamp(10px, 3vw, 20px)',
  },

  mainTitle: {
    marginBottom: 'clamp(20px, 4vw, 30px)',
  },

  titleLine1: {
    display: 'block',
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(20px, 5vw, 42px)',
    color: '#D4A574',
    letterSpacing: 'clamp(4px, 1.5vw, 8px)',
    marginBottom: '10px',
  },

  titleLine2: {
    display: 'block',
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(36px, 10vw, 72px)',
    color: '#fff',
    fontWeight: '700',
    fontStyle: 'italic',
    textShadow: '0 0 40px rgba(212, 165, 116, 0.3)',
    lineHeight: '1.1',
  },

  introSubtitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: 'rgba(255, 255, 255, 0.7)',
    fontStyle: 'italic',
    marginBottom: 'clamp(25px, 5vw, 40px)',
  },

  introDescription: {
    marginBottom: 'clamp(25px, 5vw, 40px)',
  },

  introParagraph: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(14px, 3.5vw, 16px)',
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: '1.8',
    marginBottom: '15px',
  },

  difficultyIndicator: {
    marginBottom: 'clamp(25px, 5vw, 40px)',
  },

  difficultyItem: {
    display: 'inline-block',
    color: '#D4A574',
    fontSize: 'clamp(14px, 3.5vw, 18px)',
    margin: '0 clamp(4px, 1.5vw, 8px)',
    animation: 'float 3s ease-in-out infinite',
  },

  difficultyLabel: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(10px, 2.5vw, 12px)',
    color: 'rgba(255, 255, 255, 0.5)',
    letterSpacing: 'clamp(1px, 0.5vw, 3px)',
    marginTop: '15px',
    textTransform: 'uppercase',
  },

  startButton: {
    background: 'linear-gradient(135deg, #C84B31 0%, #8B4513 100%)',
    border: 'none',
    padding: 'clamp(14px, 3vw, 18px) clamp(30px, 8vw, 50px)',
    borderRadius: '50px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'clamp(10px, 2vw, 15px)',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 40px rgba(200, 75, 49, 0.4)',
    touchAction: 'manipulation',
  },

  buttonText: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(12px, 3vw, 16px)',
    color: '#fff',
    letterSpacing: 'clamp(1px, 0.5vw, 3px)',
  },

  buttonArrow: {
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: '#fff',
  },

  introOrnamentBottom: {
    marginTop: 'clamp(30px, 6vw, 50px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(10px, 3vw, 20px)',
  },

  introFooter: {
    marginTop: 'clamp(20px, 4vw, 30px)',
    marginBottom: '10px',
  },

  introSignature: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(18px, 4vw, 22px)',
    color: '#D4A574',
    fontStyle: 'italic',
  },

  ornamentLine: {
    width: 'clamp(40px, 10vw, 60px)',
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #D4A574, transparent)',
  },

  ornamentSymbol: {
    color: '#D4A574',
    fontSize: 'clamp(10px, 2vw, 12px)',
  },

  // Progress Indicator
  progressContainer: {
    position: 'fixed',
    top: 'clamp(10px, 2vw, 20px)',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 50,
    textAlign: 'center',
    padding: '0 10px',
  },

  progressLabel: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(10px, 2.5vw, 12px)',
    color: 'rgba(255, 255, 255, 0.6)',
    letterSpacing: '2px',
    marginBottom: '10px',
    textTransform: 'uppercase',
  },

  progressBar: {
    display: 'flex',
    gap: 'clamp(8px, 2vw, 12px)',
    justifyContent: 'center',
  },

  progressDot: {
    width: 'clamp(10px, 2.5vw, 12px)',
    height: 'clamp(10px, 2.5vw, 12px)',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
  },

  // Puzzle Container (shared)
  puzzleContainer: {
    width: '100%',
    maxWidth: '700px',
    padding: 'clamp(15px, 4vw, 40px)',
    animation: 'slideUp 0.8s ease-out',
  },

  puzzleHeader: {
    textAlign: 'center',
    marginBottom: 'clamp(20px, 5vw, 40px)',
  },

  puzzleNumber: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(11px, 2.5vw, 14px)',
    color: '#D4A574',
    letterSpacing: 'clamp(3px, 1vw, 5px)',
    marginBottom: 'clamp(10px, 2vw, 15px)',
    textTransform: 'uppercase',
  },

  puzzleTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(24px, 6vw, 40px)',
    color: '#fff',
    fontWeight: '600',
    marginBottom: 'clamp(15px, 3vw, 20px)',
    lineHeight: '1.2',
  },

  puzzleInstruction: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(13px, 3.2vw, 16px)',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.6',
  },

  // Puzzle 1: Les Portes du Riad
  levelIndicator: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(8px, 2vw, 12px)',
    marginBottom: 'clamp(20px, 4vw, 30px)',
    flexWrap: 'wrap',
  },

  levelDot: {
    width: 'clamp(10px, 2.5vw, 14px)',
    height: 'clamp(10px, 2.5vw, 14px)',
    borderRadius: '50%',
    transition: 'all 0.4s ease',
  },

  levelText: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(11px, 2.5vw, 14px)',
    color: 'rgba(255, 255, 255, 0.6)',
    letterSpacing: '2px',
    marginLeft: 'clamp(8px, 2vw, 15px)',
  },

  doorContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: 'clamp(20px, 4vw, 30px)',
    perspective: '1000px',
    position: 'relative',
  },

  doorFrame: {
    background: 'linear-gradient(180deg, #2d1810 0%, #1a0f0a 100%)',
    borderRadius: 'clamp(60px, 15vw, 120px) clamp(60px, 15vw, 120px) 8px 8px',
    padding: 'clamp(12px, 3vw, 25px)',
    border: 'clamp(3px, 0.8vw, 6px) solid #D4A574',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), inset 0 0 30px rgba(212, 165, 116, 0.1)',
    transition: 'transform 1.5s ease-in-out',
    transformOrigin: 'left center',
    position: 'relative',
    overflow: 'hidden',
  },

  doorArch: {
    textAlign: 'center',
    marginBottom: 'clamp(10px, 2.5vw, 20px)',
    padding: 'clamp(8px, 2vw, 15px)',
    borderBottom: '2px solid rgba(212, 165, 116, 0.3)',
  },

  archPattern: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(12px, 3vw, 20px)',
    color: '#D4A574',
    letterSpacing: 'clamp(4px, 1.5vw, 12px)',
    textShadow: '0 0 15px rgba(212, 165, 116, 0.5)',
  },

  symbolGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 'clamp(8px, 2vw, 15px)',
    padding: 'clamp(10px, 2.5vw, 20px)',
  },

  symbolButton: {
    width: 'clamp(50px, 15vw, 80px)',
    height: 'clamp(50px, 15vw, 80px)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'clamp(2px, 0.5vw, 3px) solid rgba(212, 165, 116, 0.6)',
    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    position: 'relative',
    touchAction: 'manipulation',
    cursor: 'pointer',
  },

  symbolIcon: {
    fontSize: 'clamp(22px, 6vw, 36px)',
    transition: 'all 0.3s ease',
  },

  doorHandle: {
    position: 'absolute',
    right: 'clamp(8px, 2vw, 15px)',
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'none',
  },

  handleRing: {
    fontSize: 'clamp(18px, 4vw, 28px)',
    color: '#D4A574',
    textShadow: '0 0 10px rgba(212, 165, 116, 0.5)',
  },

  doorBottom: {
    textAlign: 'center',
    marginTop: 'clamp(10px, 2.5vw, 20px)',
    paddingTop: 'clamp(8px, 2vw, 15px)',
    borderTop: '2px solid rgba(212, 165, 116, 0.3)',
  },

  bottomPattern: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(10px, 2.5vw, 14px)',
    color: 'rgba(212, 165, 116, 0.6)',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
  },

  doorLight: {
    position: 'absolute',
    left: '0',
    top: '0',
    right: '0',
    bottom: '0',
    background: 'radial-gradient(ellipse at center, rgba(255, 215, 0, 0.4) 0%, transparent 70%)',
    pointerEvents: 'none',
    animation: 'pulse 2s ease-in-out infinite',
    zIndex: -1,
  },

  controlArea: {
    textAlign: 'center',
    marginBottom: 'clamp(15px, 3vw, 20px)',
    minHeight: 'clamp(50px, 10vw, 60px)',
  },

  startSequenceBtn: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(12px, 3vw, 16px)',
    padding: 'clamp(12px, 3vw, 18px) clamp(20px, 5vw, 40px)',
    background: 'linear-gradient(135deg, #C84B31 0%, #8B4513 100%)',
    border: 'none',
    borderRadius: '50px',
    color: '#fff',
    cursor: 'pointer',
    letterSpacing: 'clamp(1px, 0.3vw, 2px)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'clamp(8px, 2vw, 15px)',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 30px rgba(200, 75, 49, 0.4)',
    touchAction: 'manipulation',
  },

  btnIcon: {
    fontSize: 'clamp(10px, 2.5vw, 14px)',
    opacity: 0.8,
  },

  statusMessage: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(14px, 3.5vw, 18px)',
    color: 'rgba(255, 255, 255, 0.8)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(10px, 2vw, 15px)',
  },

  statusIcon: {
    fontSize: 'clamp(24px, 6vw, 32px)',
    animation: 'pulse 1s ease-in-out infinite',
  },

  playingIndicator: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(8px, 2vw, 12px)',
  },

  sequenceProgress: {
    display: 'flex',
    gap: 'clamp(5px, 1.5vw, 8px)',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  progressPip: {
    width: 'clamp(8px, 2vw, 12px)',
    height: 'clamp(8px, 2vw, 12px)',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
  },

  failMessage: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(14px, 3.5vw, 18px)',
    color: '#ff6b6b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(8px, 2vw, 12px)',
    padding: 'clamp(10px, 2.5vw, 15px) clamp(15px, 4vw, 30px)',
    background: 'rgba(255, 0, 0, 0.1)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 0, 0, 0.3)',
    textAlign: 'center',
    flexWrap: 'wrap',
  },

  failIcon: {
    fontSize: 'clamp(18px, 4vw, 24px)',
  },

  levelUpMessage: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(14px, 3.5vw, 18px)',
    color: '#4CAF50',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(8px, 2vw, 12px)',
    padding: 'clamp(10px, 2.5vw, 15px) clamp(15px, 4vw, 30px)',
    background: 'rgba(76, 175, 80, 0.1)',
    borderRadius: '12px',
    border: '1px solid rgba(76, 175, 80, 0.3)',
    textAlign: 'center',
    flexWrap: 'wrap',
  },

  hintToggle: {
    display: 'block',
    margin: '10px auto',
    fontFamily: "'Nunito', sans-serif",
    fontSize: '14px',
    padding: '8px 20px',
    background: 'transparent',
    border: 'none',
    color: 'rgba(255, 255, 255, 0.5)',
    cursor: 'pointer',
    textDecoration: 'underline',
  },

  puzzleStats: {
    textAlign: 'center',
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(12px, 3vw, 14px)',
    color: 'rgba(255, 255, 255, 0.6)',
  },

  // Puzzle 2: Cryptogram
  cryptogramBox: {
    background: 'rgba(0, 0, 0, 0.4)',
    borderRadius: '16px',
    padding: 'clamp(15px, 4vw, 30px)',
    marginBottom: 'clamp(20px, 4vw, 30px)',
    border: '1px solid rgba(212, 165, 116, 0.3)',
    textAlign: 'center',
  },

  cryptogramLabel: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(10px, 2.5vw, 12px)',
    color: '#D4A574',
    letterSpacing: 'clamp(1px, 0.5vw, 3px)',
    marginBottom: 'clamp(12px, 3vw, 20px)',
    textTransform: 'uppercase',
  },

  cryptogramText: {
    display: 'flex',
    justifyContent: 'center',
    gap: 'clamp(6px, 2vw, 12px)',
    marginBottom: 'clamp(12px, 3vw, 20px)',
    flexWrap: 'wrap',
  },

  cryptoLetter: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(20px, 6vw, 36px)',
    color: '#fff',
    padding: 'clamp(6px, 1.5vw, 10px) clamp(8px, 2vw, 15px)',
    background: 'rgba(212, 165, 116, 0.2)',
    borderRadius: '8px',
    border: '1px solid rgba(212, 165, 116, 0.4)',
  },

  cryptogramHint: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(13px, 3.2vw, 16px)',
    color: 'rgba(255, 255, 255, 0.6)',
    fontStyle: 'italic',
  },

  alphabetHelper: {
    marginBottom: 'clamp(20px, 4vw, 30px)',
    textAlign: 'center',
  },

  alphabetRow: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 'clamp(2px, 0.8vw, 4px)',
  },

  alphabetLetter: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(9px, 2.2vw, 12px)',
    color: 'rgba(255, 255, 255, 0.4)',
    padding: 'clamp(2px, 0.8vw, 4px) clamp(4px, 1vw, 6px)',
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '4px',
  },

  inputContainer: {
    display: 'flex',
    gap: 'clamp(10px, 2.5vw, 15px)',
    justifyContent: 'center',
    marginBottom: 'clamp(15px, 3vw, 20px)',
    flexWrap: 'wrap',
    padding: '0 10px',
  },

  textInput: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    padding: 'clamp(10px, 2.5vw, 15px) clamp(15px, 4vw, 25px)',
    background: 'rgba(0, 0, 0, 0.5)',
    border: '2px solid rgba(212, 165, 116, 0.5)',
    borderRadius: '12px',
    color: '#fff',
    textAlign: 'center',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
    outline: 'none',
    width: 'clamp(180px, 50vw, 250px)',
    maxWidth: '100%',
  },

  submitButton: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(12px, 3vw, 14px)',
    padding: 'clamp(12px, 3vw, 15px) clamp(20px, 5vw, 30px)',
    background: 'linear-gradient(135deg, #1A4D2E 0%, #0f2e1a 100%)',
    border: '2px solid rgba(212, 165, 116, 0.5)',
    borderRadius: '12px',
    color: '#D4A574',
    cursor: 'pointer',
    letterSpacing: '2px',
    transition: 'all 0.3s ease',
    touchAction: 'manipulation',
  },

  hintButton: {
    display: 'block',
    margin: 'clamp(15px, 3vw, 20px) auto',
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(12px, 3vw, 14px)',
    padding: 'clamp(8px, 2vw, 10px) clamp(18px, 4vw, 25px)',
    background: 'transparent',
    border: '1px solid rgba(212, 165, 116, 0.4)',
    borderRadius: '25px',
    color: 'rgba(255, 255, 255, 0.6)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    touchAction: 'manipulation',
  },

  hintBox: {
    background: 'rgba(212, 165, 116, 0.1)',
    borderRadius: '12px',
    padding: 'clamp(12px, 3vw, 20px)',
    marginTop: 'clamp(12px, 3vw, 20px)',
    border: '1px solid rgba(212, 165, 116, 0.2)',
  },

  hintText: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(12px, 3vw, 14px)',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '10px',
  },

  successMessage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(10px, 2.5vw, 15px)',
    marginTop: 'clamp(20px, 4vw, 30px)',
    padding: 'clamp(12px, 3vw, 20px)',
    background: 'linear-gradient(135deg, rgba(26, 77, 46, 0.6) 0%, rgba(15, 46, 26, 0.6) 100%)',
    borderRadius: '12px',
    border: '2px solid rgba(212, 165, 116, 0.5)',
    animation: 'glow 2s ease-in-out infinite',
    textAlign: 'center',
    flexWrap: 'wrap',
  },

  successIcon: {
    fontSize: 'clamp(18px, 4vw, 24px)',
    color: '#D4A574',
  },

  // Puzzle 3: Sequence
  sequenceContainer: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 'clamp(6px, 2vw, 12px)',
    marginBottom: 'clamp(20px, 4vw, 30px)',
  },

  sequenceItem: {
    width: 'clamp(45px, 12vw, 70px)',
    height: 'clamp(45px, 12vw, 70px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'clamp(8px, 2vw, 12px)',
    transition: 'all 0.3s ease',
  },

  sequenceSymbol: {
    fontSize: 'clamp(16px, 4vw, 24px)',
    color: '#D4A574',
  },

  patternHint: {
    textAlign: 'center',
    marginBottom: 'clamp(20px, 4vw, 30px)',
  },

  patternLabel: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(13px, 3.2vw, 16px)',
    color: 'rgba(255, 255, 255, 0.6)',
    fontStyle: 'italic',
  },

  optionsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: 'clamp(10px, 2.5vw, 15px)',
    flexWrap: 'wrap',
  },

  optionButton: {
    padding: 'clamp(12px, 3vw, 20px) clamp(18px, 5vw, 30px)',
    borderRadius: '12px',
    border: '2px solid rgba(212, 165, 116, 0.4)',
    cursor: 'pointer',
    fontSize: 'clamp(16px, 4vw, 24px)',
    color: '#D4A574',
    transition: 'all 0.3s ease',
    touchAction: 'manipulation',
    background: 'rgba(139, 69, 19, 0.4)',
  },

  // Puzzle 4: Le Marchand d'Épices
  spiceContainer: {
    background: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 'clamp(12px, 3vw, 20px)',
    padding: 'clamp(15px, 4vw, 30px)',
    marginBottom: 'clamp(20px, 4vw, 30px)',
    border: '2px solid rgba(212, 165, 116, 0.3)',
  },

  equation: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(6px, 2vw, 15px)',
    marginBottom: '8px',
    padding: 'clamp(10px, 2.5vw, 15px)',
    background: 'rgba(26, 77, 46, 0.3)',
    borderRadius: '12px',
    flexWrap: 'wrap',
  },

  equationLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(4px, 1.5vw, 10px)',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  spiceIcon: {
    fontSize: 'clamp(22px, 6vw, 32px)',
  },

  spiceIconLarge: {
    fontSize: 'clamp(28px, 8vw, 42px)',
  },

  mathSymbol: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(16px, 4vw, 24px)',
    color: '#D4A574',
    fontWeight: 'bold',
  },

  mathSymbolLarge: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(22px, 6vw, 32px)',
    color: '#D4A574',
    fontWeight: 'bold',
  },

  equationResult: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(20px, 5vw, 28px)',
    color: '#fff',
    fontWeight: 'bold',
    minWidth: 'clamp(35px, 8vw, 50px)',
    textAlign: 'center',
  },

  equationLabel: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(10px, 2.5vw, 12px)',
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
    marginBottom: 'clamp(12px, 3vw, 20px)',
  },

  finalEquation: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(10px, 3vw, 20px)',
    marginTop: 'clamp(15px, 4vw, 25px)',
    marginBottom: '8px',
    padding: 'clamp(15px, 4vw, 25px)',
    background: 'linear-gradient(135deg, rgba(200, 75, 49, 0.3) 0%, rgba(139, 69, 19, 0.3) 100%)',
    borderRadius: '16px',
    border: '2px solid rgba(212, 165, 116, 0.5)',
    flexWrap: 'wrap',
  },

  equationMystery: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(28px, 8vw, 42px)',
    color: '#FFD700',
    fontWeight: 'bold',
    animation: 'pulse 2s ease-in-out infinite',
  },

  finalEquationLabel: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(13px, 3.2vw, 16px)',
    color: '#D4A574',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: '10px',
  },

  spiceLegend: {
    display: 'flex',
    justifyContent: 'center',
    gap: 'clamp(15px, 4vw, 30px)',
    marginBottom: 'clamp(20px, 4vw, 30px)',
    flexWrap: 'wrap',
  },

  legendItem2: {
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(5px, 1.5vw, 8px)',
  },

  legendIcon: {
    fontSize: 'clamp(18px, 4.5vw, 24px)',
  },

  legendText: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(12px, 3vw, 14px)',
    color: 'rgba(255, 255, 255, 0.7)',
  },

  spiceInput: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(24px, 6vw, 32px)',
    padding: 'clamp(10px, 2.5vw, 15px) clamp(15px, 4vw, 25px)',
    background: 'rgba(0, 0, 0, 0.5)',
    border: '3px solid rgba(212, 165, 116, 0.6)',
    borderRadius: '12px',
    color: '#FFD700',
    textAlign: 'center',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
    outline: 'none',
    width: 'clamp(90px, 25vw, 120px)',
  },

  // Puzzle 5: Final Riddle
  riddleContainer: {
    background: 'linear-gradient(135deg, rgba(26, 77, 46, 0.3) 0%, rgba(15, 46, 26, 0.3) 100%)',
    borderRadius: 'clamp(12px, 3vw, 20px)',
    padding: 'clamp(20px, 5vw, 40px)',
    marginBottom: 'clamp(25px, 5vw, 40px)',
    border: '2px solid rgba(212, 165, 116, 0.3)',
    textAlign: 'center',
  },

  riddleOrnament: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(14px, 3.5vw, 18px)',
    color: '#D4A574',
    letterSpacing: 'clamp(5px, 1.5vw, 10px)',
    margin: 'clamp(10px, 2.5vw, 15px) 0',
  },

  riddleText: {
    padding: 'clamp(12px, 3vw, 20px) 0',
  },

  riddleLine: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: 'rgba(255, 255, 255, 0.9)',
    fontStyle: 'italic',
    lineHeight: '1.8',
    marginBottom: '5px',
  },

  riddleQuestion: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(18px, 5vw, 24px)',
    color: '#D4A574',
    marginTop: 'clamp(15px, 3vw, 20px)',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
  },

  finalInput: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(18px, 5vw, 24px)',
    padding: 'clamp(15px, 3vw, 20px) clamp(20px, 5vw, 40px)',
    background: 'rgba(0, 0, 0, 0.5)',
    border: '3px solid rgba(212, 165, 116, 0.6)',
    borderRadius: '15px',
    color: '#fff',
    textAlign: 'center',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
    outline: 'none',
    width: '100%',
    maxWidth: '400px',
  },

  finalSubmitButton: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(13px, 3.2vw, 16px)',
    padding: 'clamp(15px, 3vw, 20px) clamp(25px, 6vw, 40px)',
    background: 'linear-gradient(135deg, #C84B31 0%, #8B4513 100%)',
    border: 'none',
    borderRadius: '50px',
    color: '#fff',
    cursor: 'pointer',
    letterSpacing: 'clamp(1px, 0.5vw, 3px)',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 30px rgba(200, 75, 49, 0.4)',
    touchAction: 'manipulation',
  },

  grandReveal: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
    zIndex: 200,
    animation: 'revealGlow 1s ease-out',
    padding: '20px',
    width: '90%',
    maxWidth: '400px',
  },

  revealGlow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 'clamp(200px, 60vw, 300px)',
    height: 'clamp(200px, 60vw, 300px)',
    background: 'radial-gradient(circle, rgba(212, 165, 116, 0.4) 0%, transparent 70%)',
    borderRadius: '50%',
  },

  revealIcon: {
    display: 'block',
    fontSize: 'clamp(50px, 15vw, 80px)',
    marginBottom: 'clamp(12px, 3vw, 20px)',
    animation: 'float 2s ease-in-out infinite',
  },

  revealText: {
    display: 'block',
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(24px, 7vw, 36px)',
    color: '#D4A574',
    letterSpacing: 'clamp(4px, 1.5vw, 10px)',
    textShadow: '0 0 30px rgba(212, 165, 116, 0.8)',
  },

  revealSubtext: {
    display: 'block',
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(13px, 3.2vw, 16px)',
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 'clamp(12px, 3vw, 20px)',
  },

  // Invitation Reveal
  invitationContainer: {
    width: '100%',
    maxWidth: '800px',
    padding: 'clamp(10px, 3vw, 20px)',
    animation: 'slideUp 1s ease-out',
    position: 'relative',
  },

  confettiContainer: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    overflow: 'hidden',
    zIndex: 5,
  },

  confetti: {
    position: 'absolute',
    width: 'clamp(6px, 1.5vw, 10px)',
    height: 'clamp(6px, 1.5vw, 10px)',
    borderRadius: '2px',
    animation: 'confettiFall 5s linear infinite',
  },

  invitationCard: {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
    backdropFilter: 'blur(20px)',
    borderRadius: 'clamp(15px, 4vw, 30px)',
    padding: 'clamp(25px, 6vw, 50px) clamp(20px, 5vw, 40px)',
    border: '2px solid rgba(212, 165, 116, 0.4)',
    boxShadow: '0 30px 80px rgba(0, 0, 0, 0.4)',
    position: 'relative',
    zIndex: 10,
  },

  cardOrnamentTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'clamp(8px, 2vw, 15px)',
    marginBottom: 'clamp(20px, 4vw, 30px)',
    flexWrap: 'wrap',
  },

  ornamentStar: {
    color: '#D4A574',
    fontSize: 'clamp(12px, 3vw, 16px)',
  },

  ornamentDiamond: {
    color: '#D4A574',
    fontSize: 'clamp(18px, 4vw, 24px)',
  },

  ornamentLineGold: {
    width: 'clamp(30px, 10vw, 60px)',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #D4A574, transparent)',
  },

  congratsText: {
    textAlign: 'center',
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(14px, 3.5vw, 18px)',
    color: '#D4A574',
    marginBottom: 'clamp(15px, 3vw, 20px)',
    animation: 'pulse 2s ease-in-out infinite',
  },

  invitationTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(28px, 8vw, 56px)',
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 'clamp(10px, 2vw, 15px)',
    textShadow: '0 0 40px rgba(212, 165, 116, 0.4)',
    lineHeight: '1.1',
  },

  invitationSubtitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 'clamp(25px, 5vw, 40px)',
  },

  dateBox: {
    background: 'linear-gradient(135deg, rgba(200, 75, 49, 0.3) 0%, rgba(139, 69, 19, 0.3) 100%)',
    borderRadius: 'clamp(12px, 3vw, 20px)',
    padding: 'clamp(20px, 4vw, 30px)',
    textAlign: 'center',
    marginBottom: 'clamp(25px, 5vw, 40px)',
    border: '2px solid rgba(212, 165, 116, 0.4)',
  },

  dateLabel: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(11px, 2.5vw, 14px)',
    color: '#D4A574',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
    marginBottom: 'clamp(10px, 2vw, 15px)',
    textTransform: 'uppercase',
  },

  dateMain: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(24px, 7vw, 48px)',
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
    marginBottom: '10px',
  },

  dateLocation: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(16px, 4vw, 22px)',
    color: 'rgba(255, 255, 255, 0.8)',
    fontStyle: 'italic',
  },

  detailsSection: {
    transition: 'all 0.8s ease-out',
    marginBottom: 'clamp(25px, 5vw, 40px)',
  },

  storySection: {
    transition: 'all 0.8s ease-out',
    marginBottom: 'clamp(25px, 5vw, 40px)',
  },

  storyBox: {
    background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.15) 0%, rgba(139, 69, 19, 0.1) 100%)',
    borderRadius: 'clamp(12px, 3vw, 20px)',
    padding: 'clamp(20px, 5vw, 35px)',
    border: '1px solid rgba(212, 165, 116, 0.3)',
    textAlign: 'center',
  },

  storyEmoji: {
    fontSize: 'clamp(24px, 6vw, 32px)',
    marginBottom: 'clamp(12px, 3vw, 20px)',
    letterSpacing: 'clamp(5px, 1.5vw, 10px)',
  },

  storyText: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(14px, 3.5vw, 16px)',
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: '1.8',
    marginBottom: '15px',
  },

  storyTextHighlight: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: '#D4A574',
    fontStyle: 'italic',
    marginTop: 'clamp(12px, 3vw, 20px)',
    marginBottom: '0',
  },

  messageIntro: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: '#D4A574',
    fontStyle: 'italic',
    marginBottom: '15px',
  },

  signatureName: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(22px, 5vw, 28px)',
    fontWeight: '600',
    display: 'block',
    marginTop: '10px',
  },

  formSubtitle: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(14px, 3.5vw, 16px)',
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 'clamp(15px, 4vw, 25px)',
  },

  sectionTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: '#D4A574',
    textAlign: 'center',
    letterSpacing: 'clamp(2px, 0.8vw, 5px)',
    marginBottom: 'clamp(20px, 4vw, 30px)',
  },

  programGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
    gap: 'clamp(12px, 3vw, 20px)',
  },

  programItem: {
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 'clamp(12px, 2.5vw, 16px)',
    padding: 'clamp(15px, 4vw, 25px)',
    textAlign: 'center',
    border: '1px solid rgba(212, 165, 116, 0.2)',
    transition: 'all 0.3s ease',
  },

  programIcon: {
    fontSize: 'clamp(30px, 8vw, 40px)',
    marginBottom: 'clamp(10px, 2vw, 15px)',
  },

  programTime: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(11px, 2.5vw, 14px)',
    color: '#D4A574',
    letterSpacing: '2px',
    marginBottom: 'clamp(6px, 1.5vw, 10px)',
  },

  programTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(18px, 4.5vw, 22px)',
    color: '#fff',
    fontWeight: '600',
    marginBottom: 'clamp(6px, 1.5vw, 10px)',
  },

  programDesc: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(12px, 3vw, 14px)',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.5',
  },

  costsNote: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 'clamp(12px, 3vw, 18px)',
    marginTop: 'clamp(25px, 5vw, 35px)',
    padding: 'clamp(15px, 4vw, 25px)',
    background: 'rgba(212, 165, 116, 0.1)',
    borderRadius: 'clamp(12px, 2.5vw, 16px)',
    border: '1px dashed rgba(212, 165, 116, 0.4)',
  },

  costsIcon: {
    fontSize: 'clamp(20px, 5vw, 28px)',
    flexShrink: 0,
  },

  costsText: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(13px, 3.2vw, 15px)',
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: '1.7',
  },

  messageSection: {
    transition: 'all 0.8s ease-out',
    marginBottom: 'clamp(25px, 5vw, 40px)',
  },

  personalMessage: {
    background: 'rgba(26, 77, 46, 0.2)',
    borderRadius: 'clamp(12px, 2.5vw, 16px)',
    padding: 'clamp(20px, 4vw, 30px)',
    textAlign: 'center',
    border: '1px solid rgba(212, 165, 116, 0.2)',
  },

  signature: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(16px, 4vw, 20px)',
    color: '#D4A574',
    fontStyle: 'italic',
    marginTop: 'clamp(15px, 3vw, 20px)',
  },

  formSection: {
    transition: 'all 0.8s ease-out',
  },

  formTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(15px, 3.5vw, 18px)',
    color: '#D4A574',
    textAlign: 'center',
    letterSpacing: 'clamp(1px, 0.5vw, 3px)',
    marginBottom: 'clamp(12px, 3vw, 20px)',
  },

  formContainer: {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 'clamp(12px, 2.5vw, 16px)',
    padding: 'clamp(5px, 1.5vw, 10px)',
    marginBottom: 'clamp(15px, 3vw, 20px)',
    overflow: 'hidden',
  },

  googleForm: {
    width: '100%',
    height: 'clamp(400px, 80vh, 600px)',
    border: 'none',
    borderRadius: '12px',
  },

  formNote: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(12px, 3vw, 14px)',
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
  },

  formLink: {
    color: '#D4A574',
    marginLeft: '5px',
    textDecoration: 'underline',
  },

  cardOrnamentBottom: {
    marginTop: 'clamp(25px, 5vw, 40px)',
    textAlign: 'center',
  },

  ornamentPattern: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(14px, 3.5vw, 18px)',
    color: '#D4A574',
    letterSpacing: 'clamp(8px, 2vw, 15px)',
  },
};
