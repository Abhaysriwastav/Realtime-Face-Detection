import json
import base64
import cv2
import numpy as np
from channels.generic.websocket import AsyncWebsocketConsumer
from deepface import DeepFace
import os

# Suppress TF logs
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

class EmotionConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        print("WebSocket Connected")
        await self.accept()

    async def disconnect(self, close_code):
        print(f"WebSocket Disconnected: {close_code}")

    async def receive(self, text_data):
        try:
            data = json.loads(text_data)
            image_data = data.get('image')
            
            if image_data:
                # Decode base64 image
                header, encoded = image_data.split(",", 1)
                img_bytes = base64.b64decode(encoded)
                nparr = np.frombuffer(img_bytes, np.uint8)
                frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

                # DeepFace expects path or numpy array (BGR is fine for opencv backend of deepface)
                # actions=['emotion']
                # enforce_detection=False to avoid error if no face found
                
                try:
                    analysis = DeepFace.analyze(img_path=frame, 
                                              actions=['emotion'], 
                                              enforce_detection=False,
                                              detector_backend='opencv',
                                              silent=True)
                except Exception as e:
                    print(f"DeepFace analysis failed: {e}")
                    analysis = []

                # DeepFace returns a list of result objects
                response_data = []

                if analysis:
                    # If enforce_detection=False and no face is found, it might return the whole image as a region
                    # We can check specific confidence if available, but for now we trust it or filter.
                    
                    for obj in analysis:
                        # DeepFace region: {'x': 234, 'y': 112, 'w': 34, 'h': 55}
                        region = obj.get('region', {})
                        x = int(region.get('x', 0))
                        y = int(region.get('y', 0))
                        w = int(region.get('w', 0))
                        h = int(region.get('h', 0))
                        
                        box = [x, y, w, h]
                        
                        # Map DeepFace keys to frontend expected keys
                        # Frontend expects: happy, sad, angry, neutral, surprise
                        # DeepFace gives: happiness, sadness, anger, surprise, neutral, disgust, fear
                        
                        emotion_map = {
                            'anger': 'angry',
                            'disgust': 'disgust',
                            'fear': 'fear',
                            'happiness': 'happy',
                            'sadness': 'sad',
                            'surprise': 'surprise',
                            'neutral': 'neutral'
                        }

                        deepface_emotions = obj.get('emotion', {})
                        
                        # Normalize to 0-1 AND Map keys AND Cast to native float
                        normalized_emotions = {}
                        for k, v in deepface_emotions.items():
                            new_key = emotion_map.get(k, k)
                            normalized_emotions[new_key] = float(v) / 100.0
                        
                        raw_dominant = obj.get('dominant_emotion')
                        dominant_emotion = emotion_map.get(raw_dominant, raw_dominant)
                        
                        response_data.append({
                            "box": box,
                            "emotions": normalized_emotions,
                            "dominant": dominant_emotion
                        })
                        
                    print(f"Detected: {len(response_data)} faces. Dominant: {response_data[0]['dominant'] if response_data else 'None'}")
                else:
                    print("No analysis returned")

                await self.send(text_data=json.dumps({
                    "success": True,
                    "faces": response_data
                }))
            else:
                await self.send(text_data=json.dumps({"error": "No image data provided"}))
                
        except Exception as e:
            print(f"Error in processing: {e}")
            await self.send(text_data=json.dumps({"error": str(e)}))
