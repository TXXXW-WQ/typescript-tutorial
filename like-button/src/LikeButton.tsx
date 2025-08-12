
import { useState } from 'react'
import styles from './styles/Button.module.css'
function LikeButton(){
  const [count, setCount] = useState(999);
  const handleClick = () => {
    setCount(count + 1);
  }
  return (
    <div>
      <button className={styles.button} onClick={handleClick}>♥ {count}</button>
    </div>
  )
}

export default LikeButton