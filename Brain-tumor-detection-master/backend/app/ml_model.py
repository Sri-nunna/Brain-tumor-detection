import os
import io
from PIL import Image

try:
    import numpy as np
    import tensorflow as tf
    from tensorflow.keras.preprocessing import image as keras_image
except Exception:  # pragma: no cover - environment-specific
    np = None
    tf = None
    keras_image = None


class BrainTumorModel:
    def __init__(self, model_path="best_brain_tumor_model.keras"):
        self.model_path = model_path
        self.model = None
        self.class_names = ["glioma", "meningioma", "notumor", "pituitary"]
        self.load_model()

    def load_model(self):
        """Load the trained model"""
        if tf is None or np is None or keras_image is None:
            raise RuntimeError("TensorFlow/Keras dependencies are unavailable in this environment")

        if os.path.exists(self.model_path):
            try:
                self.model = tf.keras.models.load_model(self.model_path)
                print("Model loaded successfully")
            except Exception as exc:
                raise RuntimeError(f"Failed to load model file '{self.model_path}': {exc}") from exc
        else:
            raise FileNotFoundError(f"Model file not found at {self.model_path}")

    def preprocess_image(self, image_data):
        """Preprocess image for prediction"""
        if np is None or keras_image is None:
            raise RuntimeError("TensorFlow/Keras dependencies are unavailable in this environment")

        img = Image.open(io.BytesIO(image_data))
        img = img.resize((224, 224))
        img_array = keras_image.img_to_array(img)
        img_array = img_array / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        return img_array

    def predict(self, image_data):
        """Make prediction on image"""
        if self.model is None:
            self.load_model()

        processed_img = self.preprocess_image(image_data)
        predictions = self.model.predict(processed_img)
        predicted_class_idx = np.argmax(predictions[0])
        predicted_class = self.class_names[predicted_class_idx]

        probabilities = {
            "glioma": float(predictions[0][0]),
            "meningioma": float(predictions[0][1]),
            "notumor": float(predictions[0][2]),
            "pituitary": float(predictions[0][3])
        }

        return {
            "predicted_class": predicted_class,
            "probabilities": probabilities,
            "confidence": float(predictions[0][predicted_class_idx])
        }


class UnavailableModel:
    def __init__(self, reason):
        self.reason = reason

    def predict(self, image_data):
        raise RuntimeError(f"Brain tumor model is unavailable: {self.reason}")


# Singleton instance
_model_instance = None


def get_model():
    global _model_instance
    if _model_instance is None:
        try:
            _model_instance = BrainTumorModel()
        except Exception as exc:
            _model_instance = UnavailableModel(str(exc))
    return _model_instance