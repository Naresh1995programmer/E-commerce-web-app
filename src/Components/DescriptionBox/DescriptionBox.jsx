import React from 'react'
import './DescriptionBox.css';

const DescriptionBox = () => {
    return (
        <div className='DescriptionBox'>
            <div className="DescriptionBox-Navigator">
                <div className="DescriptionBox-nav-box">Description</div>
                <div className="DescriptionBox-nav-box fade">Review (122) </div>
            </div>
            <div className="DescriptionBox-paragraph">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In impedit
                    consequuntur eveniet voluptatibus, quod eos rerum autem? Incidunt, quam consequuntur.
                    Deserunt molestias qui totam saepe maxime id repudiandae commodi officia.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Natus fuga commodi maiores, modi iusto accusantium error mollitia itaque sed,
                    aut, ab corporis quidem adipisci iure explicabo! Explicabo voluptatem nobis doloremque aspernatur,
                    alias quaerat ea quidem autem quia id, nesciunt, nemo atque deleniti est dolorem vero
                    harum voluptas provident. Consequatur, officiis?</p>
            </div>

        </div>
    )
}

export default DescriptionBox