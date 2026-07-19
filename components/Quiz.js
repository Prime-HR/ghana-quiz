'use client';
import { useState } from 'react';
import ResultCard from './ResultCard';

const questions = [
  {
    question: "According to the 2021 Population and Housing Census data found in the sources, what surprisingly high percentage of married individuals in Ghana have not officially registered their marriage?",
    options: ["45.7%", "59.9%", "80.8%", "97.1%"],
    answer: 2,
    reminderText: "Fun Fact: The 2021 census highlighted the continued prevalence of customary practices, showing that 80.8% of married people have unregistered marriages, reaching as high as 97.1% in the Northern Region!"
  },
  {
    question: "In the historic December 2024 Ghanaian general election detailed in the sources, who made history by becoming the nation's first female Vice President?",
    options: ["Akua Donkor", "Jane Naana Opoku-Agyemang", "Evelyn Serwaa Bonsu", "Maryam Esaka Kriesie"],
    answer: 1,
    reminderText: "Fun Fact: Jane Naana Opoku-Agyemang made history as the first woman elected Vice President of Ghana when she and John Dramani Mahama secured a decisive victory for the National Democratic Congress in 2024."
  },
  {
    question: "To combat international price volatility and counter multinational chocolate conglomerates, Ghana and Côte d'Ivoire formed a regional cocoa cartel in 2018 commonly referred to by what nickname?",
    options: ["Choco-Bloc", "COPEC", "The West African Cocoa Union", "The Golden Tree Initiative"],
    answer: 1,
    reminderText: "Fun Fact: Earning the nickname \"COPEC\" (a play on OPEC for cocoa), the Côte d'Ivoire–Ghana Cocoa Initiative was formed by the world's top two cocoa producers to enforce a living wage differential on export sales."
  },
  {
    question: "According to the sources, which British officer oversaw the destruction of the royal Ashanti mausoleum in Kumasi in 1895, leaving only a few authentic traditional Asante buildings standing today?",
    options: ["Diogo de Azambuja", "George Maclean", "Robert Baden-Powell", "Albert Ernest Kitson"],
    answer: 2,
    reminderText: "On this day in history, much of the Ashanti Empire's stunning wattle-and-daub architecture was lost to warfare, particularly when British forces led by Robert Baden-Powell razed the royal mausoleum in 1895."
  },
  {
    question: "Kakum National Park is famous for its breathtaking canopy walkway, but what makes the initial establishment of this park so unique compared to others in Ghana?",
    options: ["It was founded directly by the United Nations.", "It was established at the initiative of the local people rather than the State Department of Wildlife.", "It was originally built as a private colonial hunting reserve.", "It was entirely funded by multinational chocolate companies."],
    answer: 1,
    reminderText: "Fun Fact: Unlike most protected areas, Kakum National Park was uniquely established through the initiative of local people before becoming a major ecotourism spot renowned for its 350-meter-long canopy walkway!"
  },
  {
    question: "In traditional Akan culture, the royal footwear known as \"Ahenema\" has a very specific literal translation; what does the name mean?",
    options: ["Warrior King", "Golden Stool", "The King's Children", "Spider's Web"],
    answer: 2,
    reminderText: "Fun Fact: Because custom prohibited calling a chief's name in vain, these elegant wooden and leather sandals were named \"The King's Children\" to denote their high status without disrespecting the ruler."
  },
  {
    question: "The name of Ghana's capital, Accra, is derived from the Akan word \"Nkran\"—what does this word literally translate to, referencing both local wildlife and the military prowess of the Ga people?",
    options: ["Eagles", "Leopards", "Soldier Ants", "Golden Elephants"],
    answer: 2,
    reminderText: "Fun Fact: \"Nkran\" translates to \"ants\" or \"soldier ants,\" serving as a metaphor for the organized, defensive military tactics of the Ga forces and referencing the large anthills that dotted the coastal plains."
  },
  {
    question: "During his 2026 State of the Nation address, President John Dramani Mahama announced that Ghana’s GDP was expected to reach what record-breaking milestone by the end of 2025?",
    options: ["$50 billion", "$83 billion", "$113 billion", "$250 billion"],
    answer: 2,
    reminderText: "Fun Fact: Reflecting a resilient economic turnaround, the 2026 State of the Nation address highlighted that Ghana's GDP surged from $83 billion to an impressive $113 billion, placing it among Africa's top 10 largest economies."
  },
  {
    question: "When Ghana became the first sub-Saharan colony to gain independence in 1957, President Kwame Nkrumah famously declared that the nation's independence was \"meaningless\" unless what happened?",
    options: ["The capital was moved to Accra.", "The global cocoa trade was nationalized.", "It was linked up with the total liberation of the African continent.", "The British monarchy officially apologized for the slave trade."],
    answer: 2,
    reminderText: "On this day in 1957 history, Kwame Nkrumah's powerful Pan-Africanist vision inspired over 30 other African countries to declare independence over the following decade!"
  },
  {
    question: "Built by the Portuguese in 1482, which structure in Ghana holds the title of the oldest European stone building south of the Sahara?",
    options: ["Ussher Fort", "Fort Christiansborg", "Elmina Castle (Castle of St George)", "Cape Coast Castle"],
    answer: 2,
    reminderText: "Fun Fact: Originally commissioned by King John II of Portugal to support the gold trade, Elmina Castle is the oldest European stone structure in Sub-Saharan Africa and later became a dark centerpiece of the transatlantic slave trade."
  }
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (index) => {
    if (isAnswered) return; // Prevent clicking again

    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return <ResultCard score={score} total={questions.length} />;
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];

  return (
    <div className="glass-card">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="question-section">
        <div className="subtitle">
          Question {currentQuestion + 1} of {questions.length}
        </div>
        <div className="question-text">
          {currentQ.question}
        </div>
      </div>

      <div className="options-grid">
        {currentQ.options.map((option, index) => {
          let btnClass = 'option-btn';
          if (isAnswered) {
            if (index === currentQ.answer) {
              btnClass += ' correct';
            } else if (index === selectedOption) {
              btnClass += ' wrong';
            }
          } else if (selectedOption === index) {
            btnClass += ' selected';
          }

          return (
            <button
              key={index}
              className={btnClass}
              onClick={() => handleOptionClick(index)}
              disabled={isAnswered}
            >
              {option}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="reminder-box">
          <div className="reminder-title">💡 Fun Fact / Reminder:</div>
          <div className="reminder-text">{currentQ.reminderText}</div>
          
          <button className="btn-primary" onClick={handleNextQuestion} style={{ marginTop: '1.5rem', width: '100%' }}>
            {currentQuestion === questions.length - 1 ? 'See Final Score' : 'Next Question ➡️'}
          </button>
        </div>
      )}
    </div>
  );
}
