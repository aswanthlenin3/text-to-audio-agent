from fastapi import FastAPI
from fastapi.responses import FileResponse
from pydantic import BaseModel
from gtts import gTTS
import uuid
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
class TextData(BaseModel):
    text: str

@app.post("/convert")
def tts_api(data: TextData):
    text = data.text
    _filename = f"audio_output.mp3"

    tts = gTTS(text)
    tts.save(_filename)

    return FileResponse(_filename, media_type="audio/mpeg", filename=_filename)
