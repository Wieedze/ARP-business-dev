import sys, numpy as np, librosa
for path in sys.argv[1:]:
    y, sr = librosa.load(path, sr=22050, mono=True)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    onset = librosa.onset.onset_strength(y=y, sr=sr)
    # pulse clarity: autocorrelation peak of onset envelope
    ac = librosa.autocorrelate(onset - onset.mean())
    clarity = float(ac[10:200].max() / ac[0])
    cent = float(np.median(librosa.feature.spectral_centroid(y=y, sr=sr)))
    rms = librosa.feature.rms(y=y)[0]
    print(f"{path.split('/')[-1]:26s} tempo {float(np.atleast_1d(tempo)[0]):6.1f}  pulse {clarity:.2f}  centroid {cent:6.0f} Hz  dur {len(y)/sr:5.0f}s")
