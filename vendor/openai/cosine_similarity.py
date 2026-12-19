# Extracted unchanged from OpenAI Cookbook examples/utils/embeddings_utils.py (MIT). See LICENSE.
import numpy as np

def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))
