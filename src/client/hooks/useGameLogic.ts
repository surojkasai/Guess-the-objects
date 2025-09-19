
// import { useReducer, useEffect, useCallback } from "react";

// export interface Level {
//   image: string;
//   answer: string;
//   options: string[];
// }

// export const levels: Level[] = [
//    { image: "/tajmahal.png", answer: "TAJMAHAL", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/bird.png", answer: "BIRD", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/dog.png", answer: "DOG", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/kite.png", answer: "KITE", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/McLaren.png", answer: "MCLAREN", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/camel.png", answer: "CAMEL", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/colosseum.png", answer: "COLOSSEUM", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/rubiks.png", answer: "RUBIKS", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/zebra.png", answer: "ZEBRA", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
//   { image: "/bicycle.png", answer: "BICYCLE", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
// ];

// type GameState = {
//   level: number;
//   guessedLetters: string[];
//   revealedTiles: boolean[];
//   displayOptions: string[];
//   showFullImage: boolean;
//   score: number;
//   lastGuessCorrect: boolean | null;
//   totalTime: number; 
//   usedLetters: Set<string>;
//   gameOver: boolean;
//   levelComplete: boolean; 
//   transitioning: boolean;
// };

// type Action =
//   | { type: "initLevel"; answerLength: number; options: string[]; revealed: boolean[] }
//   | { type: "handleGuess"; letter: string; answer: string }
//   | { type: "tick" }
//   | { type: "revealAllTiles" }
//   | { type: "resetLastGuess" }
//   | { type: "endGame" }
//   | { type: "restartGame" }
//   | { type: "setTransitioning"; transitioning: boolean }
//   | { type: "completeLevel" };


// const initialState: GameState = {
//   level: 0,
//   guessedLetters: [],
//   revealedTiles: Array(9).fill(false),
//   displayOptions: [],
//   showFullImage: false,
//   score: 0,
//   lastGuessCorrect: null,
//   totalTime: 0,
//   usedLetters: new Set(),
//   gameOver: false,
//   levelComplete: false,
//   transitioning: false,
// };

// function generateOptions(answer: string): string[] {
//   const letters = new Set(answer.split(""));
//   while (letters.size < 18) {
//     letters.add(String.fromCharCode(65 + Math.floor(Math.random() * 26)));
//   }
//   return Array.from(letters).sort(() => Math.random() - 0.5);
// }

// function randomTwoTiles(): boolean[] {
//   const arr = Array(9).fill(false);
//   const first = Math.floor(Math.random() * 9);
//   let second = Math.floor(Math.random() * 9);
//   while (second === first) second = Math.floor(Math.random() * 9);
//   arr[first] = true;
//   arr[second] = true;
//   return arr;
// }

// function gameReducer(state: GameState, action: Action): GameState {
//   switch (action.type) {
//     case "initLevel":
//       return {
//         ...state,
//         guessedLetters: Array(action.answerLength).fill(""),
//         displayOptions: action.options,
//         revealedTiles: action.revealed,
//         showFullImage: false,
//         lastGuessCorrect: null,
//         usedLetters: new Set(),
//       };

//       case "completeLevel":
//       return {
//         ...state,
//         levelComplete: true,
//       };
      
//     case "setTransitioning":
//       return {
//         ...state,
//         transitioning: action.transitioning,
//       };

//     case "handleGuess": {
//       // Ignore if already guessed
//       if (state.usedLetters.has(action.letter)) {
//         return { ...state, lastGuessCorrect: null };
//       }

      
//       const updated = [...state.guessedLetters];
//       let correct = false;
//       let newlyRevealed = false;

      
//       // Fill all matching letters
//       action.answer.split("").forEach((ch, i) => {
//         if (ch === action.letter && updated[i] === "") {
//           updated[i] = action.letter;
//           correct = true;
//           newlyRevealed = true;
//         }
//       });

//       const newRevealed = [...state.revealedTiles];
//       if (correct && newlyRevealed) {
//         const unrevealed = newRevealed
//           .map((v, i) => (!v ? i : -1))
//           .filter(i => i >= 0);
//         if (unrevealed.length > 0) {
//           const randomIdx = unrevealed[Math.floor(Math.random() * unrevealed.length)]!;
//           newRevealed[randomIdx] = true;
//         }
//       }

//       const levelComplete = updated.join("") === action.answer;
//       const isLastLevel = state.level + 1 >= levels.length;

//       return {
//         ...state,
//         guessedLetters: updated,
//         lastGuessCorrect: correct,
//         revealedTiles: levelComplete ? Array(9).fill(true) : newRevealed,
//         showFullImage: levelComplete,
//         score: levelComplete
//           ? state.score + 10 // add score on level completion
//           : !correct
//           ? state.score - 5 // wrong guess penalty
//           : state.score,
//            levelComplete: levelComplete, 
//         level: levelComplete && !isLastLevel ? state.level + 1 : state.level,
//         gameOver: levelComplete && isLastLevel ? true : state.gameOver,
//         usedLetters: new Set([...state.usedLetters, action.letter]),
//       };
//     }

//     case "tick":
//       if (state.gameOver) return state;
//       return { ...state, totalTime: state.totalTime + 1 };

//     case "revealAllTiles":
//       return { ...state, revealedTiles: Array(9).fill(true), showFullImage: true };

//     case "resetLastGuess":
//       return { ...state, lastGuessCorrect: null };

//     case "endGame":
//       return { ...state, gameOver: true };

//     case "restartGame":{
//        const firstLevel = levels[0];
//        if (!firstLevel) return { ...initialState }; 
//       return { ...initialState ,
//         guessedLetters: Array(firstLevel.answer.length).fill(""),
//     displayOptions: generateOptions(firstLevel.answer),
//     revealedTiles: randomTwoTiles(),

//       };
//     }
//     default:
//       return state;
//   }
// }

// export const useGameLogic = () => {
//   const [state, dispatch] = useReducer(gameReducer, initialState);

//   const currentLevel = levels[state.level];

//   // Preload all images
//   useEffect(() => {
//     levels.forEach(l => {
//       const img = new Image();
//       img.src = l.image;
//     });
//   }, []);

//   const initLevel = useCallback(() => {
//     if (!currentLevel) return;
//     dispatch({
//       type: "initLevel",
//       answerLength: currentLevel.answer.length,
//       options: generateOptions(currentLevel.answer),
//       revealed: randomTwoTiles(),
//     });
//   }, [currentLevel]);

//   useEffect(() => {
//     initLevel();
//   }, [state.level, initLevel]);

//   // Timer for total elapsed time
//   useEffect(() => {
//     if (state.gameOver) return;
//     const timer = setInterval(() => {
//       dispatch({ type: "tick" });
//     }, 1000);
//     return () => clearInterval(timer);
//   }, [state.gameOver]);


//   const handleGuess = useCallback(
//   (letter: string) => {
//     if (!currentLevel || state.gameOver) return;
//     const upper = letter.toUpperCase();

//     // Dispatch guess normally
//     dispatch({ type: "handleGuess", letter: upper, answer: currentLevel.answer });

//     // Reset last guess quickly
//     setTimeout(() => dispatch({ type: "resetLastGuess" }), 400);

//     // Check if level is complete
//     const updatedGuesses = state.guessedLetters.map((l, i) =>
//       l || (currentLevel.answer[i] === upper ? upper : "")
//     );
//     const levelComplete = updatedGuesses.join("") === currentLevel.answer;
//     const nextLevelIndex = state.level + 1;
//     const nextLevel = levels[nextLevelIndex];
//     const isLastLevel = nextLevelIndex >= levels.length;

//     // If this is the last level and it's complete, end the game
//     if (levelComplete && isLastLevel) {
//       void endGame();
//     }
  
//   },
//   [currentLevel, state.gameOver, state.guessedLetters, state.level]
// );



//   const restartLevel = useCallback(() => initLevel(), [initLevel]);
//   const restartGame = useCallback(() => dispatch({ type: "restartGame" }), []);



// const submitScore = useCallback(async (username: string, score: number, totalTime: number) => {
//   try {
//     const response = await fetch('/api/add-score', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ username, score, totalTime }),
//     });
    
//     if (!response.ok) {
//       throw new Error('Failed to submit score');
//     }
    
//     return await response.json();
//   } catch (error) {
//     console.error('Error submitting score:', error);
//   }
// }, []);

// const endGame = useCallback(async () => {
//   // Use Reddit username if available, otherwise generate a random one
//   let username = "Player_" + Math.floor(Math.random() * 1000);
//   try {
//      const userResponse = await fetch('/api/current-user');
//     const userData = await userResponse.json();
//     if (userData?.username) {
//       username = userData.username;
//     }
//   } catch (e) {
//     console.log("Could not get Reddit username, using random", e);
//   }
  
//   await submitScore(username, state.score, state.totalTime);
//   dispatch({ type: "endGame" });
//   return username;
// }, [state.score, state.totalTime, submitScore]);



//   return {
//     ...state,
//     currentLevel,
//     handleGuess,
//     restartLevel,
//     restartGame,
//     endGame,
//   };
// };


import { useReducer, useEffect, useCallback } from "react";

export interface Level {
  image: string;
  answer: string;
  options: string[];
}

export const levels: Level[] = [
  { image: "/tajmahal.png", answer: "TAJMAHAL", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/bird.png", answer: "BIRD", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/kite.png", answer: "KITE", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/camel.png", answer: "CAMEL", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/colosseum.png", answer: "COLOSSEUM", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/rubiks.png", answer: "RUBIKS", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/dog.png", answer: "DOG", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/bicycle.png", answer: "BICYCLE", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/helicopter.png", answer: "HELICOPTER", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },
  { image: "/eiffel.png", answer: "EIFFEL", options: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("") },

];

type GameState = {
  level: number;
  guessedLetters: string[];
  revealedTiles: boolean[];
  displayOptions: string[];
  showFullImage: boolean;
  score: number;
  lastGuessCorrect: boolean | null;
  totalTime: number; 
  usedLetters: Set<string>;
  gameOver: boolean;
  levelComplete: boolean; 
  transitioning: boolean;
};

type Action =
  | { type: "initLevel"; answerLength: number; options: string[]; revealed: boolean[] }
  | { type: "handleGuess"; letter: string; answer: string }
  | { type: "tick" }
  | { type: "revealAllTiles" }
  | { type: "resetLastGuess" }
  | { type: "endGame" }
  | { type: "restartGame" }
  | { type: "setTransitioning"; transitioning: boolean }
  | { type: "completeLevel" }
  | { type: "NEXT_LEVEL" }; 


const initialState: GameState = {
  level: 0,
  guessedLetters: [],
  revealedTiles: Array(9).fill(false),
  displayOptions: [],
  showFullImage: false,
  score: 0,
  lastGuessCorrect: null,
  totalTime: 0,
  usedLetters: new Set(),
  gameOver: false,
  levelComplete: false,
  transitioning: false,
};

function generateOptions(answer: string): string[] {
  const letters = new Set(answer.split(""));
  while (letters.size < 18) {
    letters.add(String.fromCharCode(65 + Math.floor(Math.random() * 26)));
  }
  return Array.from(letters).sort(() => Math.random() - 0.5);
}

function randomTwoTiles(): boolean[] {
  const arr = Array(9).fill(false);
  const first = Math.floor(Math.random() * 9);
  let second = Math.floor(Math.random() * 9);
  while (second === first) second = Math.floor(Math.random() * 9);
  arr[first] = true;
  arr[second] = true;
  return arr;
}

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "initLevel":
      return {
        ...state,
        guessedLetters: Array(action.answerLength).fill(""),
        displayOptions: action.options,
        revealedTiles: action.revealed,
        showFullImage: false,
        lastGuessCorrect: null,
        usedLetters: new Set(),
      };

      case "completeLevel":
      return {
        ...state,
        levelComplete: true,
      };
      
    case "setTransitioning":
      return {
        ...state,
        transitioning: action.transitioning,
      };

    case "handleGuess": {
      // Ignore if already guessed
      if (state.usedLetters.has(action.letter)) {
        return { ...state, lastGuessCorrect: null };
      }

      
      const updated = [...state.guessedLetters];
      let correct = false;
      let newlyRevealed = false;

      
      // Fill all matching letters
      action.answer.split("").forEach((ch, i) => {
        if (ch === action.letter && updated[i] === "") {
          updated[i] = action.letter;
          correct = true;
          newlyRevealed = true;
        }
      });

      const newRevealed = [...state.revealedTiles];
      if (correct && newlyRevealed) {
        const unrevealed = newRevealed
          .map((v, i) => (!v ? i : -1))
          .filter(i => i >= 0);
        if (unrevealed.length > 0) {
          const randomIdx = unrevealed[Math.floor(Math.random() * unrevealed.length)]!;
          newRevealed[randomIdx] = true;
        }
      }

      const levelComplete = updated.join("") === action.answer;
      const isLastLevel = state.level + 1 >= levels.length;

      return {
        ...state,
        guessedLetters: updated,
        lastGuessCorrect: correct,
        revealedTiles: levelComplete ? Array(9).fill(true) : newRevealed,
        showFullImage: levelComplete,
        score: levelComplete
          ? state.score + 10 // add score on level completion
          : !correct
          ? state.score - 5 // wrong guess penalty
          : state.score,
           levelComplete: levelComplete, 
        //level: levelComplete && !isLastLevel ? state.level + 1 : state.level,
        
        gameOver: levelComplete && isLastLevel ? true : state.gameOver,
        usedLetters: new Set([...state.usedLetters, action.letter]),
      };
    }
    
    case "tick":
      if (state.gameOver) return state;
      return { ...state, totalTime: state.totalTime + 1 };

    case "revealAllTiles":
      return { ...state, revealedTiles: Array(9).fill(true), showFullImage: true };

    case "resetLastGuess":
      return { ...state, lastGuessCorrect: null };

    case "endGame":
      return { ...state, gameOver: true };

    case "restartGame":{
       const firstLevel = levels[0];
       if (!firstLevel) return { ...initialState }; 
      return { ...initialState ,
        guessedLetters: Array(firstLevel.answer.length).fill(""),
    displayOptions: generateOptions(firstLevel.answer),
    revealedTiles: randomTwoTiles(),

      };
    }
     case "NEXT_LEVEL": {
      const isLastLevel = state.level + 1 >= levels.length;
      if (isLastLevel) {
        return { ...state, gameOver: true, levelComplete: false };
      }
      return {
        ...state,
        level: state.level + 1,
        levelComplete: false, // Reset for the next level
        transitioning: false, // Optional: for smooth animations
      };
    }
    default:
      return state;
  }
}

export const useGameLogic = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const currentLevel = levels[state.level];

  // Preload all images
  useEffect(() => {
    levels.forEach(l => {
      const img = new Image();
      img.src = l.image;
    });
  }, []);

  useEffect(() => {
    // If the level is complete and the game isn't over
    if (state.levelComplete && !state.gameOver) {
      // Optional: Set a "transitioning" state for animations
      dispatch({ type: "setTransitioning", transitioning: true });

      // Wait for 2 seconds (2000ms) before moving to the next level
      const timer = setTimeout(() => {
        dispatch({ type: "NEXT_LEVEL" });
      }, 2000);

      // Cleanup function to clear the timer if the component unmounts
      return () => clearTimeout(timer);
    }
  }, [state.levelComplete, state.gameOver]);

  const initLevel = useCallback(() => {
    if (!currentLevel) return;
    dispatch({
      type: "initLevel",
      answerLength: currentLevel.answer.length,
      options: generateOptions(currentLevel.answer),
      revealed: randomTwoTiles(),
    });
  }, [currentLevel]);

  useEffect(() => {
    initLevel();
  }, [state.level, initLevel]);

  // Timer for total elapsed time
  useEffect(() => {
    if (state.gameOver || state.levelComplete) return;
    const timer = setInterval(() => {
      dispatch({ type: "tick" });
    }, 1000);
    return () => clearInterval(timer);
  }, [state.gameOver,state.levelComplete]);


  const handleGuess = useCallback(
  (letter: string) => {
    if (!currentLevel || state.gameOver|| state.levelComplete) return;
    const upper = letter.toUpperCase();

    // Dispatch guess normally
    dispatch({ type: "handleGuess", letter: upper, answer: currentLevel.answer });

    // Reset last guess quickly
    setTimeout(() => dispatch({ type: "resetLastGuess" }), 400);

    // Check if level is complete
    // const updatedGuesses = state.guessedLetters.map((l, i) =>
    //   l || (currentLevel.answer[i] === upper ? upper : "")
    // );
    // const levelComplete = updatedGuesses.join("") === currentLevel.answer;
    // const nextLevelIndex = state.level + 1;
    // const nextLevel = levels[nextLevelIndex];
    // const isLastLevel = nextLevelIndex >= levels.length;

    // // If this is the last level and it's complete, end the game
    // if (levelComplete && isLastLevel) {
    //   void endGame();
    // }
  
  },
  [currentLevel, state.gameOver, state.guessedLetters, state.level]
);



  const restartLevel = useCallback(() => initLevel(), [initLevel]);
  const restartGame = useCallback(() => dispatch({ type: "restartGame" }), []);



const submitScore = useCallback(async (username: string, score: number, totalTime: number) => {
  try {
    const response = await fetch('/api/add-score', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, score, totalTime }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to submit score');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error submitting score:', error);
  }
}, []);

const endGame = useCallback(async () => {
  // Use Reddit username if available, otherwise generate a random one
  let username = "Player_" + Math.floor(Math.random() * 1000);
  try {
     const userResponse = await fetch('/api/current-user');
    const userData = await userResponse.json();
    if (userData?.username) {
      username = userData.username;
    }
  } catch (e) {
    console.log("Could not get Reddit username, using random", e);
  }
  
  await submitScore(username, state.score, state.totalTime);
  dispatch({ type: "endGame" });
  return username;
}, [state.score, state.totalTime, submitScore]);



  return {
    ...state,
    currentLevel,
    handleGuess,
    restartLevel,
    restartGame,
    endGame,
  };
};

