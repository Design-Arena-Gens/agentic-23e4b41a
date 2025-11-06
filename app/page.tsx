'use client'

import { useState } from 'react'

const storyPages = [
  {
    page: 0,
    text: "Whiskers and Billy: A Tale of Friendship",
    illustration: "🐱🐐",
    isCover: true
  },
  {
    page: 1,
    text: "Once upon a time, in a cozy little farm nestled between rolling green hills, there lived a curious orange cat named Whiskers.",
    illustration: "🐱🏡"
  },
  {
    page: 2,
    text: "Whiskers loved to explore every corner of the farm, from the old red barn to the sunny meadows filled with wildflowers.",
    illustration: "🌻🌾"
  },
  {
    page: 3,
    text: "One spring morning, Whiskers heard a tiny bleating sound coming from the barn. She padded over quietly to investigate.",
    illustration: "🐱👂"
  },
  {
    page: 4,
    text: "There, nestled in fresh hay, was the tiniest baby goat she had ever seen. His fur was white as snow with patches of brown.",
    illustration: "🐐✨"
  },
  {
    page: 5,
    text: "The farmer smiled and said, 'This is Billy. He was born just this morning. Would you like to be his friend, Whiskers?'",
    illustration: "👨‍🌾❤️"
  },
  {
    page: 6,
    text: "Whiskers approached slowly, sniffing the air. Billy wobbled on his tiny legs and let out the sweetest little 'maa!'",
    illustration: "🐱🐐"
  },
  {
    page: 7,
    text: "From that moment on, Whiskers and Billy became the best of friends. They were inseparable companions.",
    illustration: "🤝💫"
  },
  {
    page: 8,
    text: "Every morning, Whiskers would wake Billy up by gently pawing at his ear, ready for a new day of adventures.",
    illustration: "🌅🐱"
  },
  {
    page: 9,
    text: "Billy would stretch his little legs and shake his fluffy tail, excited to see what fun they would have together.",
    illustration: "🐐🌟"
  },
  {
    page: 10,
    text: "Their first adventure was exploring the vegetable garden. Billy wanted to taste everything he saw!",
    illustration: "🥕🌱"
  },
  {
    page: 11,
    text: "Whiskers had to stop him from eating the farmer's prized tomatoes. 'Not those, Billy! The farmer needs them,' she meowed.",
    illustration: "🍅🚫"
  },
  {
    page: 12,
    text: "Instead, Whiskers showed Billy where the sweetest clover grew, hidden behind the old oak tree.",
    illustration: "🌿🌳"
  },
  {
    page: 13,
    text: "Billy munched happily while Whiskers lounged in the warm sunshine, purring contentedly beside her friend.",
    illustration: "☀️😊"
  },
  {
    page: 14,
    text: "One day, dark clouds rolled in and thunder rumbled across the sky. Billy had never experienced a storm before.",
    illustration: "⛈️😟"
  },
  {
    page: 15,
    text: "The little goat trembled with fear as lightning flashed. Whiskers cuddled close to him in the barn.",
    illustration: "⚡🐱🐐"
  },
  {
    page: 16,
    text: "'Don't worry, Billy,' Whiskers purred softly. 'Storms are loud but they can't hurt us in here. I'll stay with you.'",
    illustration: "💙🏠"
  },
  {
    page: 17,
    text: "Billy nuzzled against his furry friend, feeling safe and warm. Together, they watched the rain through the barn door.",
    illustration: "🌧️👀"
  },
  {
    page: 18,
    text: "When the storm passed, the most beautiful rainbow appeared across the sky, painting it with brilliant colors.",
    illustration: "🌈✨"
  },
  {
    page: 19,
    text: "Billy and Whiskers ran outside, jumping in puddles and celebrating the return of sunshine together.",
    illustration: "💦🎉"
  },
  {
    page: 20,
    text: "As Billy grew bigger and stronger, he learned to jump and climb just like his feline friend.",
    illustration: "🐐💪"
  },
  {
    page: 21,
    text: "Whiskers taught Billy how to balance on the fence rails, though Billy's hooves made it trickier than Whiskers' soft paws.",
    illustration: "🤸‍♂️⚖️"
  },
  {
    page: 22,
    text: "Sometimes Billy would fall, landing softly in the hay below. But he never gave up, always trying again.",
    illustration: "🎯💫"
  },
  {
    page: 23,
    text: "Whiskers admired Billy's determination. 'You're getting better every day!' she would encourage him proudly.",
    illustration: "👏🌟"
  },
  {
    page: 24,
    text: "The two friends discovered a hidden meadow beyond the barn, filled with butterflies and singing birds.",
    illustration: "🦋🎵"
  },
  {
    page: 25,
    text: "This became their secret place, where they would spend lazy afternoons watching clouds drift by.",
    illustration: "☁️😌"
  },
  {
    page: 26,
    text: "Billy would tell Whiskers what he saw in the clouds. 'That one looks like a giant carrot!' he'd bleat excitedly.",
    illustration: "🥕☁️"
  },
  {
    page: 27,
    text: "Whiskers would laugh her soft cat laugh. 'And that one looks like a ball of yarn!' she'd add with a purr.",
    illustration: "🧶😸"
  },
  {
    page: 28,
    text: "One hot summer day, they found a cool stream flowing through the woods at the edge of the farm.",
    illustration: "🌊🌲"
  },
  {
    page: 29,
    text: "Billy loved to splash in the water, but Whiskers was more cautious. Cats don't usually enjoy getting wet!",
    illustration: "💦😼"
  },
  {
    page: 30,
    text: "Billy gently splashed water toward Whiskers, making her jump back. 'Come on, it's fun!' he bleated playfully.",
    illustration: "🐐💧"
  },
  {
    page: 31,
    text: "Finally, Whiskers dipped one paw in. The water felt surprisingly nice on such a hot day!",
    illustration: "🐱💙"
  },
  {
    page: 32,
    text: "Soon both friends were playing in the stream, cooling off and enjoying their special discovery together.",
    illustration: "🎊💦"
  },
  {
    page: 33,
    text: "As autumn arrived, the farm transformed into a canvas of red, orange, and golden yellow leaves.",
    illustration: "🍂🍁"
  },
  {
    page: 34,
    text: "Whiskers loved to pounce on the falling leaves, while Billy enjoyed the crunchy sound they made under his hooves.",
    illustration: "🐱🍃"
  },
  {
    page: 35,
    text: "They raced through the leaf piles the farmer had raked, scattering them joyfully across the yard.",
    illustration: "🏃‍♂️🍂"
  },
  {
    page: 36,
    text: "The farmer would shake his head and smile, unable to be upset at the two adorable troublemakers.",
    illustration: "👨‍🌾😊"
  },
  {
    page: 37,
    text: "One crisp morning, Billy woke to find the whole farm covered in a blanket of white. 'Snow!' he bleated in wonder.",
    illustration: "❄️🐐"
  },
  {
    page: 38,
    text: "Whiskers was already outside, her paw prints making tiny patterns in the fresh powder.",
    illustration: "🐾❄️"
  },
  {
    page: 39,
    text: "Billy bounded out to join her, his bigger hoofprints mixing with Whiskers' delicate tracks.",
    illustration: "👣💫"
  },
  {
    page: 40,
    text: "They played in the snow until their noses were cold and their hearts were warm with happiness.",
    illustration: "☃️❤️"
  },
  {
    page: 41,
    text: "That evening, they curled up together in the barn, sharing warmth and stories of their snowy adventure.",
    illustration: "🏠💕"
  },
  {
    page: 42,
    text: "Winter brought special challenges. The water in their drinking trough sometimes froze solid.",
    illustration: "🧊💧"
  },
  {
    page: 43,
    text: "But Whiskers and Billy learned to work together, showing the farmer when they needed help.",
    illustration: "🤝👨‍🌾"
  },
  {
    page: 44,
    text: "Billy would bleat loudly while Whiskers meowed, creating a chorus that always got the farmer's attention.",
    illustration: "🎵📢"
  },
  {
    page: 45,
    text: "The farmer appreciated their teamwork. 'You two are quite the pair!' he'd say with a chuckle.",
    illustration: "👍😄"
  },
  {
    page: 46,
    text: "When spring returned, new baby animals arrived at the farm. Billy and Whiskers became like older siblings to them.",
    illustration: "🐣🐤"
  },
  {
    page: 47,
    text: "They taught the little chicks where to find the best seeds and showed the ducklings the safe part of the pond.",
    illustration: "🦆🌾"
  },
  {
    page: 48,
    text: "A tiny kitten arrived, and Whiskers patiently showed her how to groom herself and catch mice.",
    illustration: "🐱🐭"
  },
  {
    page: 49,
    text: "Billy helped the new baby goat learn to climb and jump, just as Whiskers had once helped him.",
    illustration: "🐐🎓"
  },
  {
    page: 50,
    text: "The farm became a happy community, with Whiskers and Billy at the center of it all.",
    illustration: "🏡💖"
  },
  {
    page: 51,
    text: "One day, a fox appeared at the edge of the farm, eyeing the chickens with hungry eyes.",
    illustration: "🦊⚠️"
  },
  {
    page: 52,
    text: "Billy stood tall and brave, lowering his horns. Whiskers arched her back and hissed loudly.",
    illustration: "🐐🐱"
  },
  {
    page: 53,
    text: "Together, they made such a fierce display that the fox thought better of it and ran away.",
    illustration: "🏃‍♂️💨"
  },
  {
    page: 54,
    text: "The chickens clucked their thanks, and the farmer praised his two brave guardians.",
    illustration: "🐔🏆"
  },
  {
    page: 55,
    text: "Summer festivals came to the nearby village, and the farmer decided to bring Whiskers and Billy along.",
    illustration: "🎪🎉"
  },
  {
    page: 56,
    text: "Children gathered around, amazed by the friendship between a cat and a goat. They petted both gently.",
    illustration: "👧👦"
  },
  {
    page: 57,
    text: "Billy showed off his jumping skills while Whiskers demonstrated her graceful balance on the fence rail.",
    illustration: "🎭✨"
  },
  {
    page: 58,
    text: "Everyone agreed they had never seen such a wonderful pair of friends in all their lives.",
    illustration: "👏🌟"
  },
  {
    page: 59,
    text: "Back at the farm, life continued with its gentle rhythms. Each day brought new small adventures.",
    illustration: "🌅🔄"
  },
  {
    page: 60,
    text: "Sometimes they would simply sit together, watching the sunset paint the sky in brilliant hues.",
    illustration: "🌇💜"
  },
  {
    page: 61,
    text: "Billy would rest his head on Whiskers' soft fur, and she would purr a gentle lullaby.",
    illustration: "😴🎶"
  },
  {
    page: 62,
    text: "These quiet moments were just as precious as their exciting adventures, filled with comfort and trust.",
    illustration: "💕🌟"
  },
  {
    page: 63,
    text: "Years passed, and both friends grew older. Billy's horns became more impressive, and Whiskers' whiskers grew longer.",
    illustration: "⏰🐐🐱"
  },
  {
    page: 64,
    text: "But their friendship remained as strong as ever, a bond that nothing could break.",
    illustration: "💪❤️"
  },
  {
    page: 65,
    text: "They still explored together, though perhaps a bit more slowly than in their younger days.",
    illustration: "🚶‍♂️🚶"
  },
  {
    page: 66,
    text: "The other animals on the farm looked up to them, seeing their friendship as an example to follow.",
    illustration: "👀⭐"
  },
  {
    page: 67,
    text: "Young animals would ask, 'How did you become such good friends?' Billy and Whiskers would share their story.",
    illustration: "📖💬"
  },
  {
    page: 68,
    text: "'We learned that friendship isn't about being the same,' Whiskers would explain with a wise purr.",
    illustration: "🐱🎓"
  },
  {
    page: 69,
    text: "'It's about accepting each other's differences and being there through every season,' Billy would add.",
    illustration: "🐐💭"
  },
  {
    page: 70,
    text: "The young ones would listen carefully, understanding the wisdom in their words.",
    illustration: "👂✨"
  },
  {
    page: 71,
    text: "As another spring arrived, bringing fresh flowers and warm breezes, Whiskers and Billy felt grateful.",
    illustration: "🌸🌼"
  },
  {
    page: 72,
    text: "They had shared countless adventures, weathered storms together, and created beautiful memories.",
    illustration: "📸💖"
  },
  {
    page: 73,
    text: "Their friendship had taught everyone on the farm that love and loyalty know no boundaries.",
    illustration: "🌈❤️"
  },
  {
    page: 74,
    text: "And so, in their cozy farm between the rolling hills, Whiskers and Billy continued their wonderful life together.",
    illustration: "🏡🐱🐐"
  },
  {
    page: 75,
    text: "For true friendship, as they had shown, is the greatest treasure of all. The End.",
    illustration: "💎✨"
  }
]

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)
  const [viewMode, setViewMode] = useState<'all' | 'single'>('all')

  return (
    <div className="book-container">
      <div className="book-header">
        <h1>📚 Whiskers & Billy 📚</h1>
        <p>A 75-Page Illustrated Storybook Adventure</p>
      </div>

      <div className="controls">
        <button onClick={() => setViewMode(viewMode === 'all' ? 'single' : 'all')}>
          {viewMode === 'all' ? '📖 View Single Page' : '📚 View All Pages'}
        </button>
        {viewMode === 'single' && (
          <>
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
            >
              ← Previous
            </button>
            <span style={{ margin: '0 20px', fontWeight: 'bold' }}>
              Page {currentPage + 1} of {storyPages.length}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(storyPages.length - 1, currentPage + 1))}
              disabled={currentPage === storyPages.length - 1}
            >
              Next →
            </button>
          </>
        )}
        <button onClick={() => window.print()}>
          🖨️ Print Book
        </button>
      </div>

      <div className="pages-grid">
        {viewMode === 'all' ? (
          storyPages.map((page, index) => (
            <div key={index} className={`page ${page.isCover ? 'cover-page' : ''}`}>
              {!page.isCover && <div className="page-number">Page {page.page}</div>}
              <div className="page-content">
                {page.isCover ? (
                  <>
                    <h2 className="cover-title">{page.text}</h2>
                    <div className="cover-illustration">{page.illustration}</div>
                    <p className="cover-subtitle">An adorable tale of friendship</p>
                  </>
                ) : (
                  <>
                    <div className="page-illustration">
                      <div className="illustration-text">{page.illustration}</div>
                    </div>
                    <div className="page-text">{page.text}</div>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className={`page ${storyPages[currentPage].isCover ? 'cover-page' : ''}`}>
            {!storyPages[currentPage].isCover && (
              <div className="page-number">Page {storyPages[currentPage].page}</div>
            )}
            <div className="page-content">
              {storyPages[currentPage].isCover ? (
                <>
                  <h2 className="cover-title">{storyPages[currentPage].text}</h2>
                  <div className="cover-illustration">{storyPages[currentPage].illustration}</div>
                  <p className="cover-subtitle">An adorable tale of friendship</p>
                </>
              ) : (
                <>
                  <div className="page-illustration">
                    <div className="illustration-text">{storyPages[currentPage].illustration}</div>
                  </div>
                  <div className="page-text">{storyPages[currentPage].text}</div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
