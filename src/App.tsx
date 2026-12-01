import background from './assets/Background.png';
import steam from './assets/Flame1.png';
import orange_cat_sleeping from './assets/OrangeCat_Sleepingg.png'
import orange_cat_awake from './assets/OrangeCat_Awake.png'
import white_cat_sleeping from './assets/WhiteCat_Sleeping.png'
import white_cat_awake from './assets/WhiteCat_Awake.png'
import snooze from './assets/snooze.png'
import talking_cloud from './assets/CloudNormal.png'
import purr from './assets/purr.png'
import React, { useState, useRef } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {

  // Function to get API facts
  const [fact, setFact] = useState("");
  const [bored, setBored] = useState("");
  const [isOrSleeping, setOrSleeping] = useState(true);
  const [isWhSleeping, setWhSleeping] = useState(true);
  const timerOrangeCat = useRef<NodeJS.Timeout | null>(null);
  const timerWhiteCat = useRef<NodeJS.Timeout | null>(null);

  async function clickOrangeCat() {
    if (timerOrangeCat.current != null) {
      clearTimeout(timerOrangeCat.current);
    } 

    setOrSleeping(false);

    setFact("");
    getFact();

    timerOrangeCat.current = setTimeout(() => {
      setOrSleeping(true);
      timerOrangeCat.current = null;
    }, 3000);
  }

  async function clickWhiteCat() {
    if (timerWhiteCat.current != null) {
      clearTimeout(timerWhiteCat.current);
    } 

    setWhSleeping(false);

    setBored("");
    getWork();

    timerWhiteCat.current = setTimeout(() => {
      setWhSleeping(true);
      timerWhiteCat.current = null;
    }, 3000);
  }


  async function getFact() {
      try {
          const response = await fetch(
              'https://uselessfacts.jsph.pl/api/v2/facts/random?language=en'
          );
  
          if (!response.ok) {
              throw new Error("Request failed");
          }
  
          const data = await response.json();


          if (data.text.length <= 65) {
            setFact(data.text);
          }
          else {
            setFact("Press again. Need more magic energy!");
          }
  
  
      } catch (error) {
          setFact("My magic is not working right now!");
      }
  }


  async function getWork() {
    try {
        const response = await fetch(
            'https://bored-api.appbrewery.com/random'
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        if (data.activity.length <= 65) {
          setBored(data.activity);
        }
        else {
          setBored("Tap me again! I need more magic energy!");
        }

    } catch (error) {
        setBored("Drink some water for now! I am reviving my powers.");
    }
}


    return (
      <div className="window">
        <div className="title-bar">
            <span>Cats & Fun Facts</span>
        </div>

        <div className="App"
             style={{ backgroundImage: `url(${background})` }}>

            {/* COFFEE STEAM */}
            <img 
              src={steam}
              className="steam"
              alt="Coffee steam"
            />


          {/* ORANGE CAT */}
          <div className="orangeCat">
            <button 
              className={`cat-button ${isOrSleeping ? "orange-cat-sleeping sleeping" : "orange-cat-awake"}`}
              onClick={clickOrangeCat}>
              <img
                src={isOrSleeping ? orange_cat_sleeping : orange_cat_awake}
                alt="Orange Cat"
              />
              {isOrSleeping && (<img
                  src={purr}
                  className="orange-purr"
                  alt=""
              />)}
            </button>  

            <div className='orange-talking'>
              {!isOrSleeping && (
                <img
                  src={talking_cloud}
                  className="orange-speech-bubble"
                  alt="Orange Speech Bubble"
              />)}      

              <p className="orange-cat-quote">
                  {fact}
              </p>
            </div>

            {isOrSleeping && (
              <img
                src={snooze}
                className="orange-cat-snooze"
                alt="Orange Cat Snooze"
            /> )}
          </div>  


          {/* WHITE CAT */}
          <div className="whiteCat">
            <button 
              className={`cat-button ${isWhSleeping ? "white-cat-sleeping sleeping" : "white-cat-awake"}`}
              onClick={clickWhiteCat}>
              <img
                src={isWhSleeping ? white_cat_sleeping : white_cat_awake}
                alt="White Cat"
              />
              {isWhSleeping && (<img
                  src={purr}
                  className="white-purr"
                  alt=""
              />)}
            </button>        
            
            <div className='white-talking'>
              {!isWhSleeping && (
                <img
                  src={talking_cloud}
                  className="white-speech-bubble"
                  alt="White Speech Bubble"
              />)}      

              <p className="white-cat-quote">
                  {bored}
              </p>
            </div>


            

            {isWhSleeping && (
             <img
                src={snooze}
                className="white-cat-snooze"
                alt="White Cat Snooze"
            />)}
          </div>
        </div>
      </div>
    );
}

export default App;