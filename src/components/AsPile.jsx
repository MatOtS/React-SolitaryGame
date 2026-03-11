import Card from './Card'
import { Droppable } from '@hello-pangea/dnd';


const AsPile = (props) => {

    //console.log("props en AsPile ", props);



    return (
        <div className='w-50 h-80 rounded-lg shadow-lg text-5xl flex flex-col justify-between' >
            <Droppable droppableId={props.cardsValues.label}>
                {(provided) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                    >
                        <Card
                            symbol={props.symbol}
                            cardsValues={props.cardsValues}
                        >
                        </Card>
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    )
}

export default AsPile;