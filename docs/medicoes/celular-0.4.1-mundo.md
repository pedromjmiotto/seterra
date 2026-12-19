# Relatório do celular — versão 0.4.1 (antes da correção de 0.4.2)

Mundo inteiro, 16 cenários, Android 10, 411x780.
O teste anterior incluía 236 países (42 a mais que o quiz real de 194). Os números do quiz real ficam abaixo.
Resultado: cerca de 2 FPS em todos os cenários, até parado (480 ms por quadro).
Causa encontrada: o cronômetro do jogo redesenha a tela a cada 250 ms, e o mapa recebia listas novas e recalculava a geometria de todos os países a cada tique.
