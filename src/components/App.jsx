import { DragDropContext } from '@hello-pangea/dnd';
import '../style/App.css'
import AsPile from './AsPile'
import Card from './Card'



function App() {

  let symbols = ["♥", "♦", "♠", "♣"]
  let cardsValues = [{ "label": "A", "value": 1 }, { "label": "2", "value": 2 }, { "label": "3", "value": 3 }, { "label": "4", "value": 4 }, { "label": "5", "value": 5 }, { "label": "6", "value": 6 }, { "label": "7", "value": 7 }, { "label": "8", "value": 8 }, { "label": "9", "value": 9 }, { "label": "10", "value": 10 }, { "label": "J", "value": 11 }, { "label": "Q", "value": 12 }, { "label": "K", "value": 13 }]

  const onDragEnd = () => {

  }

  function randomizer(arr) {
    let randObject = arr[Math.floor(Math.random() * arr.length)]
    return randObject
  }

  function playingCardsGenerator() {
    
  }


  function cardsGenerator() {
    const playingCards = []
    let totalCards = 52
    const card = { symbol: "", name: "", value: "" }
    for (let i = 0; i < totalCards; i++) {
      const newCard = Object.create(card);
      newCard.symbol = randomizer(symbols)
      const cardValue = randomizer(cardsValues)
      newCard.name = cardValue.label
      newCard.value = cardValue.value
      if (playingCards.length === 0) {
        playingCards.push(newCard)
        const newCard = Object.create(card)
        newCard.symbol = randomizer(symbols)
        const cardValue = randomizer(cardsValues)
        newCard.name = cardValue.label
        newCard.value = cardValue.value
      }
      for (let j = 0; j < playingCards.length; j++) {
        console.log("luego del 2do for ", playingCards, newCard)
        if (playingCards[j].symbol === newCard.symbol && playingCards[j].name === newCard.name && playingCards[j].value === newCard.value) {
          playingCards.push(newCard)
        }
      }
    }
    return playingCards
  }

  console.log(cardsGenerator())

  return (
    <>
      <h1 className='m-auto p-4 text-center'>Solitary game</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        <AsPile symbol={randomizer(symbols)} cardsValues={randomizer(cardsValues)} />
      </DragDropContext>
      <DragDropContext onDragEnd={onDragEnd}>
        <AsPile symbol={randomizer(symbols)} cardsValues={randomizer(cardsValues)} />
      </DragDropContext>
    </>
  )
}

export default App;
