'use client';

export default function ResultCard({ score, total }) {
  const percentage = (score / total) * 100;
  
  let message = "";
  if (percentage === 100) message = "Perfect! You are a true Ghanaian Scholar! 🌟";
  else if (percentage >= 80) message = "Great job! You know a lot about Ghana! 🇬🇭";
  else if (percentage >= 60) message = "Good effort! You're on your way! 👍";
  else message = "Time to learn more about the beautiful country of Ghana! 📚";

  const handleShare = () => {
    // Using the standard Facebook Sharer URL bypasses the "Opted Out" SDK errors
    // and is much more reliable for simple sharing!
    const shareUrl = 'https://facebook.com'; // In the future, replace with your live app URL
    const quote = `I scored ${score}/${total} on the Discover Ghana Quiz! Can you beat my score?`;
    
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(quote)}`;
    
    // Open a popup window for sharing
    window.open(facebookShareUrl, 'facebook-share-dialog', 'width=600,height=500');
  };

  return (
    <div className="glass-card score-container">
      <h2 className="question-text">Quiz Complete!</h2>
      <div className="score-text">
        {score} / {total}
      </div>
      <p className="subtitle">{message}</p>
      
      <button className="share-btn" onClick={handleShare}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
        Share Result on Facebook
      </button>
      
      <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#666' }}>
        Sharing this result helps grow our page! Thank you!
      </p>
    </div>
  );
}
