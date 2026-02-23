'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import styles from './image-picker.module.css';

export default function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();
  const imageInput = useRef();
  function handlePickClick() {
    imageInput.current.click();
  }
  function handleImageChange(event) {
    const imageFile = event.target.files[0];
    if (!imageFile) {
      setPickedImage(null);
    } else {
      const fileReader = new FileReader();
      fileReader.onload = () => {
        setPickedImage(fileReader.result);
      };
      fileReader.readAsDataURL(imageFile);
    }
  }
  return (
    <div className={styles.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={styles.controls}>
      <div className={styles.preview}>
        {!pickedImage && <p>No image picked yet.</p>}
        {pickedImage && <Image src={pickedImage} alt={'Image picked by the user.'} fill />}
      </div>
        <input
          className={styles.input}
          type='file'
          id={name}
          accept='image/jpeg, image/webp'
          name={name}
          ref={imageInput}
          onChange={handleImageChange}
          required
        />
        <button className={styles.button} type='button' onClick={handlePickClick}>
          Pick an Image
        </button>
      </div>
    </div>
  );
}
