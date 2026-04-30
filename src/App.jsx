import { useState } from "react";
import questions from "./data/questions";

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [scores, setScores] = useState({
    boizao: 0,
    batata: 0,
    hybrid: 0,
  });

  const [shuffledQuestions, setShuffledQuestions] = useState(() =>
    shuffleArray(
      questions.map((question) => ({
        ...question,
        answers: shuffleArray(question.answers),
      })),
    ),
  );

  const question = shuffledQuestions[currentQuestion];
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);
  const [isPreparingResult, setIsPreparingResult] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const startQuiz = () => {
    setIsStarting(true);

    setTimeout(() => {
      setHasStarted(true);
    }, 400);
  };

  const handleAnswer = (answerType) => {
    if (selectedAnswer) return;

    setSelectedAnswer(answerType);

    setScores((prevScores) => ({
      ...prevScores,
      [answerType]: prevScores[answerType] + 1,
    }));

    const nextQuestion = currentQuestion + 1;
    const isLastQuestion = nextQuestion >= shuffledQuestions.length;

    setTimeout(() => {
      if (isLastQuestion) {
        setSelectedAnswer(null);
        setIsTransitioning(false);
        setIsVideoReady(false);
        setIsPreparingResult(true);

        setTimeout(() => {
          setIsFinished(true);
        }, 2000);

        return;
      }

      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setIsTransitioning(false);
        setIsEntering(true);

        setTimeout(() => {
          setIsEntering(false);
        }, 100);
      }, 250);
    }, 300);
  };

  const getResult = () => {
    const { boizao, batata, hybrid } = scores;

    if (boizao > batata && boizao > hybrid) return "BOIZÃO";
    if (batata > boizao && batata > hybrid) return "BATATA";
    return "HÍBRIDO";
  };

  const getResultTextColor = () => {
    const result = getResult();

    if (result === "BOIZÃO") return "text-boizao";
    if (result === "BATATA") return "text-batata";

    return "text-hybrid";
  };

  const total = scores.boizao + scores.batata + scores.hybrid;

  const boizaoPercent = Math.round((scores.boizao / total) * 100);
  const batataPercent = Math.round((scores.batata / total) * 100);

  const restartQuiz = () => {
    setCurrentQuestion(0);

    setShuffledQuestions(
      shuffleArray(
        questions.map((question) => ({
          ...question,
          answers: shuffleArray(question.answers),
        })),
      ),
    );

    setScores({
      boizao: 0,
      batata: 0,
      hybrid: 0,
    });

    setSelectedAnswer(null);
    setIsTransitioning(false);
    setIsFinished(false);
    setIsPreparingResult(false);
    setIsVideoReady(false);
    setIsRestarting(false);
  };

  const getShareText = () => {
    const result = getResult();

    return `Eu fiz o quiz Batata ou Boizão e sou: ${result}!
    E você? Faça também: https://boizaooubatata.vercel.app`;
  };

  const getResultBgColor = () => {
    const result = getResult();

    if (result === "BOIZÃO") return "bg-boizao";
    if (result === "BATATA") return "bg-batata";
    return "bg-hybrid";
  };

  const getResultVideo = () => {
    const result = getResult();

    if (result === "BOIZÃO") return "/videos/result-boizao.mp4";
    if (result === "BATATA") return "/videos/result-batata.mp4";

    return "/videos/result-hybrid.mp4";
  };

  const getResultDescription = () => {
    const result = getResult();

    if (result === "BOIZÃO") {
      return "Você tem energia de Boizão: presença forte, divertida e impossível de ignorar.";
    }

    if (result === "BATATA") {
      return "Você tem alma de Batata: fofura, carisma e um jeitinho impossível de não amar.";
    }

    return "Um pouco dos dois: o equilíbrio perfeito entre caos, fofura e personalidade.";
  };

  const handleRestartClick = () => {
    setIsRestarting(true);

    setTimeout(() => {
      restartQuiz();
      setIsRestarting(false);
    }, 400);
  };

  if (!hasStarted) {
    return (
      <main className="relative min-h-dvh overflow-hidden">
        {/* vídeo fundo */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/intro.mp4" type="video/mp4" />
        </video>

        {/* LIGHT SHADOW */}
        <div className="absolute inset-0 bg-black/25" />

        {/* CONTENT */}
        <div className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-6">
          {/* LOGO */}
          <img
            src="/images/logo.png"
            alt="Batata ou Boizão"
            className="w-64 max-w-full mb-10 drop-shadow-2xl"
          />

          {/* START BUTTON */}
          <button
            onClick={startQuiz}
            className={`
relative overflow-hidden
w-52
rounded-2xl
bg-white
px-5 py-3
text-lg font-extrabold
text-text-main
shadow-xl
transition-all duration-150
active:scale-95

${
  isStarting
    ? "animate-[greenflash_0.10s_linear_3]"
    : "animate-[button-breathe_2s_ease-in-out_infinite]"
}
`}
          >
            <span className="relative z-10">Iniciar teste</span>

            <span
              className="
      absolute top-0 left-[-40%]
      h-full w-10
      rotate-12
      bg-white/70
      blur-sm
      animate-[shine_2.5s_linear_infinite]
    "
            />
          </button>
        </div>
      </main>
    );
  }
  //return
  if (isPreparingResult && !isFinished) {
    return (
      <div className="min-h-dvh bg-bg-soft flex items-center justify-center px-6">
        <div className="text-center">
          <img
            src="/images/logo.png"
            alt="Batata ou Boizão"
            className="w-36 mx-auto mb-8 drop-shadow-2xl"
          />

          <p className="text-3xl font-black text-white animate-pulse drop-shadow-lg">
            Analisando respostas...
          </p>

          <p className="mt-3 text-sm font-semibold text-white/85">
            Calculando seu verdadeiro resultado
          </p>
        </div>
      </div>
    );
  }
  if (isFinished) {
    return (
      <div
        className={`min-h-dvh ${getResultBgColor()} flex flex-col items-center justify-center px-4 py-5 sm:p-6`}
      >
        <div className="relative w-full max-w-[430px] h-[520px] overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20">
            <img
              src="images/logo.png"
              alt="Boizão ou Batata"
              className="h-12 w-auto object-contain drop-shadow-lg"
            />
          </div>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={() => setIsVideoReady(true)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={getResultVideo()} type="video/mp4" />
          </video>

          <div className="absolute left-6 top-[32%] z-10 max-w-[180px]">
            <p className="text-2xl font-black leading-tight text-white drop-shadow-lg">
              Você é
            </p>

            <h2 className="mt-1 text-4xl font-black leading-none text-white drop-shadow-lg">
              {getResult()}
            </h2>

            <p className="mt-3 text-large font-semibold leading-snug text-white/95 drop-shadow-md">
              {getResultDescription()}
            </p>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 p-5">
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleRestartClick}
                className={`
relative overflow-hidden
rounded-2xl
bg-white
px-4 py-3
text-sm font-bold
text-text-main
shadow-xl
transition-all duration-150
active:scale-95

${
  isRestarting
    ? "animate-[greenflash_0.10s_linear_3]"
    : "animate-[button-breathe_2s_ease-in-out_infinite]"
}
`}
              >
                <span className="relative z-10">Jogar novamente</span>

                <span
                  className="
      absolute top-0 left-[-40%]
      h-full w-10
      rotate-12
      bg-white/70
      blur-sm
      animate-[shine_2.5s_linear_infinite]
    "
                />
              </button>

              <button
                onClick={() => {
                  const text = encodeURIComponent(getShareText());
                  window.open(`https://wa.me/?text=${text}`, "_blank");
                }}
                className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-xl active:scale-95 transition"
              >
                <img
                  src="/images/whatsapp-icon.png"
                  alt="WhatsApp"
                  className="w-7 h-7 object-contain"
                />
              </button>
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-[11px] tracking-[0.25em] text-white/50 select-none">
          by ferinda
        </p>
      </div>
    );
  }
  //else
  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-5 sm:p-6">
      <div className="absolute inset-0">
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat animate-[background-zoom_12s_ease-in-out_infinite]"
          style={{
            backgroundImage: "url('/images/bg.png')",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-black/10" />

      <div className="relative z-10 w-full max-w-[390px]">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-white drop-shadow">
          <img
            src="/images/logo.png"
            alt="Batata ou Boizão"
            className="w-40 max-w-full mx-auto mb-6 drop-shadow-2xl"
          />
        </h1>

        <div className="bg-white/90 backdrop-blur-md rounded-3xl px-5 py-6 shadow-xl w-full">
          <div
            className={`
    transition-all duration-300
    ${
      isTransitioning
        ? "opacity-0 translate-x-8"
        : isEntering
          ? "opacity-0 -translate-x-8"
          : "opacity-100 translate-x-0"
    }
  `}
          >
            <h2 className="text-xl font-bold mb-5 text-text-main">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.type)}
                  className={`
relative overflow-hidden
w-full rounded-2xl
bg-white
px-5 py-4
text-sm font-extrabold
text-text-main
shadow-xl
transition-all duration-150

${
  selectedAnswer === answer.type
    ? "animate-[greenflash_0.18s_linear_3]"
    : "hover:shadow-2xl active:scale-95"
}
`}
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
