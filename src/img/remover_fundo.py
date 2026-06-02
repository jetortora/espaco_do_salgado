from PIL import Image
import numpy as np

img = Image.open('logo.jpg').convert('RGBA')
data = np.array(img, dtype=np.int32)

# Amostra a cor do canto superior esquerdo como referência do fundo
ref_r, ref_g, ref_b = data[4, 4, 0], data[4, 4, 1], data[4, 4, 2]
print(f'Cor de fundo detectada: RGB({ref_r}, {ref_g}, {ref_b})')

r, g, b = data[:,:,0], data[:,:,1], data[:,:,2]

# Remove pixels dentro de uma tolerância de cor da referência
tolerancia = 45
mascara = (
    (np.abs(r - ref_r) < tolerancia) &
    (np.abs(g - ref_g) < tolerancia) &
    (np.abs(b - ref_b) < tolerancia)
)

resultado = np.array(img)  # uint8 para o resultado final
resultado[mascara, 3] = 0  # alpha = 0 (transparente)

Image.fromarray(resultado).save('logo.png')
print(f'Pixels removidos: {mascara.sum():,}')
print('logo.png salvo com fundo transparente!')
