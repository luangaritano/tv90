"""Gera tv90-local/grade.json a partir das listas abaixo.

Formato de programa: (id, duração_s, título, tem_intervalos)
  tem_intervalos=True  -> gravação que já tem comerciais originais: entra inteira, só com vinheta entre programas
  tem_intervalos=False -> episódio/filme sem comerciais: é dividido em partes com blocos de intervalo no meio
"""
import json, math, itertools, pathlib

AQUI = pathlib.Path(__file__).resolve().parent
OUT = AQUI.parent / 'grade.json'
C, S = True, False   # C = com intervalos originais, S = sem


def chunks(reels, size=180, label='Intervalo'):
    """Corta rolos longos de intervalos/chamadas em blocos de ~3 min."""
    out = []
    for vid, dur, titulo in reels:
        n = max(1, round(dur / size))
        step = dur / n
        for k in range(n):
            a, b = int(k * step), int((k + 1) * step) if k < n - 1 else dur
            out.append({'id': vid, 'titulo': f'{label} – {titulo}', 'dur': b - a, 'inicio': a, 'fim': b})
    return out


def interleave(programas, intervalos, vinheta=None, parte_max=900, min_split=1100):
    """Monta a sequência: programa (dividido em partes) + blocos de intervalo + vinheta."""
    ciclo = itertools.cycle(intervalos) if intervalos else None
    seq = []
    for vid, dur, titulo, com_int in programas:
        if com_int or dur < min_split or not ciclo:
            seq.append({'id': vid, 'titulo': titulo, 'dur': dur})
        else:
            n = math.ceil(dur / parte_max)
            step = dur / n
            for k in range(n):
                a, b = int(k * step), int((k + 1) * step) if k < n - 1 else dur
                seq.append({'id': vid, 'titulo': f'{titulo} (parte {k + 1}/{n})', 'dur': b - a, 'inicio': a, 'fim': b})
                if k < n - 1:
                    seq.append(dict(next(ciclo)))
        if ciclo and not com_int:
            seq.append(dict(next(ciclo)))
        if vinheta:
            seq.append(dict(vinheta))
    return seq


def faixa(nome, inicio, itens, dias=None):
    f = {'nome': nome, 'inicio': inicio, 'itens': itens}
    if dias is not None:
        f['dias'] = dias
    return f

# =====================================================================
# GLOBO
# =====================================================================
g_int = chunks([
    ('poz_lap5KX8', 655, 'Globo 1996'), ('FOMIdxe0IKk', 730, 'Sessão da Tarde 30/08/1993'),
    ('57GGMVvHv_k', 865, 'Sessão da Tarde 29/05/1995'), ('CFj-08ret80', 1395, 'Sessão da Tarde 11/11/1997'),
    ('v3Kq8p1tP5M', 855, 'Sessão da Tarde 19/01/1996'), ('mmgUNQIEJU8', 635, 'Sessão da Tarde 1990'),
    ('YAgJiKvB4A4', 872, 'Vale a Pena Ver de Novo 01/03/1996'), ('cEz3yb4YSRg', 1061, 'Vale a Pena Ver de Novo 26/02/1996'),
    ('a-yGctvqm5s', 506, 'Globo 1997'), ('HJRChAb-uW8', 262, 'Globo 1997'), ('KqzQkg6Ai3I', 294, 'Globo 1995'),
])
g_int_noite = chunks([
    ('9g95_F9iylY', 1194, 'Novela das 8 – 17/03/1995'), ('ZXqzIIUJIPY', 1269, 'Novela das 8 – 02/10/1995'),
    ('Av_xLDTaDuQ', 1438, 'Novela das 8 – 02/08/1996'), ('EdhIBZnFV2c', 1083, 'Novela das 8 – 20/06/1996'),
    ('uw5lGRFnhpI', 1304, 'Novela das 8 – 19/06/1997'), ('eNJLMrwF8zI', 877, 'Novela das 7 – 22/10/1996'),
    ('mffmcbY8I_4', 1403, 'Terça Nobre – 03/01/1995'), ('Qm8JX0HfEUo', 1638, 'Tela Quente – 17/11/1997'),
    ('qvycXCB3Iq0', 892, 'Tela Quente – 17/10/1994'), ('XhVQOqS6qBg', 913, 'Tela Quente – 18/08/1997'),
])
g_int_madr = chunks([
    ('j8jLBryKLaM', 541, 'Corujão 10/08/1996'), ('7oDexOUDqzM', 618, 'Madrugada na Globo 1996'),
    ('MWvqSeaVmDo', 949, 'Sessão de Gala e Corujão 1995'), ('F1SABwkb2P4', 351, 'Corujão 20/04/1996'),
    ('iUNJcv0KK1g', 1299, 'Intercine 04/11/1996'), ('vQEBUTYY-WY', 713, 'Intercine 16/06/1998'),
])
g_int_dom = chunks([
    ('bofx1DCW4qw', 658, 'Domingo Maior 11/06/1995'), ('Ohfzx8Smd7Y', 1159, 'Domingo Maior 14/09/1997'),
    ('iqJBUbVws6g', 824, 'Domingo Maior 12/10/1997'), ('9NkiN46mZF0', 360, 'Fantástico 03/12/1995'),
])
g_vinh = {'id': 'W0p7cwWFpwQ', 'titulo': 'Vinheta de cartunista da Globo', 'dur': 30, 'inicio': 0, 'fim': 30}

globo = {'numero': 5, 'nome': 'GLOBO', 'cor': '#e8e8e8', 'faixas': [
    faixa('Madrugada / Corujão', '00:00', interleave([
        ('UvKU2YarKfY', 1948, 'Jornal da Globo – 22/06/1995', C),
        ('DcQREDOnKCU', 2806, 'Globo Repórter – Solidão (29/09/1995)', S),
        ('U9oaBDxj_Zc', 1540, 'Jornal da Globo – edição completa (1995)', C),
        ('l2AAbpWEEqE', 5791, 'Retrospectiva 1995 (29/12/1995)', C),
        ('CD-OxlzRLa0', 3717, 'Globo Repórter – Presídios femininos (20/10/1995)', C),
        ('iZMCoqCMc6U', 1971, 'Globo Ciência (18/07/1993)', C),
        ('l4QcgxV5tiQ', 1255, 'Globo Ecologia (18/07/1993)', C),
        ('nyFj2tDHDOg', 4751, 'Retrospectiva 1995', S),
    ], g_int_madr, g_vinh)),
    faixa('Telecurso 2000 / Bom Dia Brasil', '06:00', interleave([
        ('rKOZDZ20LNM', 2183, 'Telecurso 2000 + Bom Dia Brasil + Bom Dia SP (02/08/1995)', C),
        ('y9P_1LtG_bc', 1863, 'Bom Dia Brasil / Bom Dia SP (04/12/1995)', C),
        ('KugR7c6gYA0', 1277, 'Bom Dia Brasil / SP (11/10/1995)', C),
        ('5fMqMC0qClw', 3514, 'Bom Dia Brasil (16/06/1997)', C),
        ('xcEsDyFGoU8', 3057, 'Bom Dia Brasil (01/04/1997)', C),
    ], [], g_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Manhã infantil – TV Colosso / Angel Mix / Xuxa', '08:00', interleave([
        ('1DJv6rdtdQw', 1377, 'Angel Mix – estreia (16/09/1996)', C),
        ('sp9usJg7RPE', 3756, 'TV Colosso (10/10/1995)', C),
        ('v5pwOoJkQOA', 1545, 'Angel Mix (1997)', C),
        ('av1JKQXOHTs', 5378, 'Xou da Xuxa (1990)', C),
        ('vbX8w6P-lIw', 17575, 'TV Colosso – manhã completa (05/02/1996)', C),
        ('t0vUuYlm8eE', 1872, 'Angel Mix (1999)', C),
        ('_EhOvngLUNk', 4425, 'Angel Mix – Especial Dia das Crianças (1996)', C),
        ('ldNJeIEEz5A', 1667, 'TV Colosso – episódio completo', C),
    ], [], g_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Xuxa Park', '08:00', interleave([
        ('UQ4QFqcO060', 5242, 'Xuxa Park (13/08/1994)', C),
        ('xFmWUNB6yCM', 6671, '1º Xuxa Park (1994)', C),
        ('qK90wsZqcms', 5913, 'Xuxa Park (23/05/1998)', C),
        ('1qX12hdIaiY', 6499, 'Xuxa Park Hits (22/05/1996)', C),
    ], [], g_vinh), dias=[6]),
    faixa('Globo Esporte / Vídeo Show', '12:00', interleave([
        ('gAitxpoRGxQ', 855, 'Globo Esporte (10/04/1996)', C),
        ('SyIdM2ujjIc', 2464, 'Vídeo Show Especial (1995)', S),
        ('gMWIplC5sls', 811, 'Globo Esporte RJ (11/04/1996)', C),
        ('6l03cmet28I', 1128, 'Vídeo Show (agosto de 1995)', S),
        ('qRy7UrAhWRI', 837, 'Globo Esporte – Atlanta 1996', C),
        ('LfS8Vt8JMYQ', 638, 'Intervalos no Vídeo Show (20/03/1995)', C),
    ], g_int, g_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Sessão da Tarde', '13:30', interleave([
        ('ite6IkuRolg', 5861, 'Os Trapalhões – Uma Escola Atrapalhada (1990)', S),
        ('qDNQKziEKYI', 5291, 'Os Trapalhões – O Mistério de Robin Hood (1990)', S),
        ('J9Q-oAO8vJg', 6019, 'Os Trapalhões – Os Três Mosqueteiros Trapalhões', S),
    ], g_int, g_vinh, parte_max=1500), dias=[1, 2, 3, 4, 5]),
    faixa('Escolinha do Professor Raimundo', '16:30', interleave([
        ('5VG-3O1-2tQ', 2684, 'Escolinha do Prof. Raimundo – Ep. 1111 (23/07/1994)', S),
        ('Hr_JxJ2F0JA', 1343, 'Escolinha do Professor Raimundo (1990)', S),
        ('qTaNZx_z06Q', 1230, 'Escolinha do Professor Raimundo (1991)', S),
        ('wOs4tmoCqEI', 2378, 'Escolinha do Professor Raimundo', S),
    ], g_int, g_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Casseta & Planeta / Você Decide', '18:00', interleave([
        ('NMvmRkV_YYQ', 2566, 'Casseta & Planeta, Urgente! (26/09/1995)', S),
        ('ilEaRyi40QU', 1581, 'Você Decide – Tragédia Brasileira (08/09/1993)', S),
        ('vp4k0RtFHZA', 2561, 'Casseta & Planeta, Urgente! (07/06/1994)', S),
        ('bSkRtuiBDAY', 2973, 'Você Decide (31/03/1994)', S),
        ('cUCRKfb5MQg', 1352, 'Casseta & Planeta, Urgente! (08/09/1998)', S),
        ('nhwKHeRnvbU', 2760, 'Você Decide – Enrascada (22/05/1997)', S),
        ('x31gsx33_wo', 2607, 'Casseta & Planeta – Melhores de 1995', S),
        ('taOJDYnBJ10', 3413, 'Você Decide – Na Marca do Pênalti (1992)', S),
    ], g_int_noite, g_vinh), dias=[1, 2, 3, 4, 5, 6]),
    faixa('Jornal Nacional', '20:00', interleave([
        ('_hH672_eTFM', 2259, 'Jornal Nacional – 12/05/1994', C),
        ('UT4NaTu2d6g', 1979, 'Jornal Nacional – 28/02/1996', C),
        ('vmujMoD8rE4', 2228, 'Jornal Nacional – 06/04/1996', C),
        ('5QO2b7JCBwg', 2079, 'Jornal Nacional – edição completa (1994)', C),
    ], [], g_vinh), dias=[1, 2, 3, 4, 5, 6]),
    faixa('Horário nobre', '20:40', interleave([
        ('LdoUScDIXdE', 2453, 'Você Decide – Em Nome do Filho (08/04/1992)', S),
        ('eZQ7uGbtQqI', 1577, 'Você Decide (18/09/1996)', S),
        ('nfaU2-zvWYk', 2733, 'Globo Repórter – Crack (1995)', S),
        ('Kqlziayh0c4', 8742, 'Criança Esperança (1995)', S),
    ], g_int_noite, g_vinh), dias=[1, 2, 3, 4, 5, 6]),
    faixa('Sai de Baixo', '22:00', interleave([
        ('hp1s5MtwsbY', 2711, 'Sai de Baixo – O Pecado Mora em Cima', S),
        ('Ys7DMI_ubbw', 2757, 'Sai de Baixo – Demissão Impossível', S),
        ('dd4-LRCZa74', 3004, 'Sai de Baixo – Pedras e Danos', S),
        ('QmC6cEuS-F8', 3008, 'Sai de Baixo – Ligeiramente Grávidos', S),
        ('D--o6BkOGgY', 2832, 'Sai de Baixo – Mães ao Alto', S),
    ], g_int_noite, g_vinh), dias=[1, 2, 3, 4, 5, 6]),
    faixa('Jornal da Globo', '23:30', interleave([
        ('UvKU2YarKfY', 1948, 'Jornal da Globo – 22/06/1995', C),
        ('U9oaBDxj_Zc', 1540, 'Jornal da Globo – edição completa (1995)', C),
        ('2nF0ULJljB0', 809, 'Jornal da Globo / Jornal Hoje / Bom Dia SP (1995)', C),
    ], [], g_vinh), dias=[1, 2, 3, 4, 5]),
    # Sábado à tarde
    faixa('Planeta Xuxa', '13:30', interleave([
        ('hFHiXmhBVls', 5999, 'Planeta Xuxa (1998)', C),
        ('XJQjiV9YvHc', 6198, 'Planeta Xuxa – estreia (05/04/1997)', C),
        ('g_z06HOe0aQ', 6347, 'Planeta Xuxa (19/04/1998)', C),
        ('2w6RGvc6V7A', 5745, 'Planeta Xuxa (26/04/1998)', C),
    ], [], g_vinh), dias=[6]),
    # Domingo
    faixa('Domingo de manhã', '06:00', interleave([
        ('kGUGUr4A4zI', 2353, 'Angel Mix – Especial de Natal (25/12/1996)', C),
        ('ldNJeIEEz5A', 1667, 'TV Colosso – episódio completo', C),
        ('ZFPDIQ7zx0c', 9037, 'Esporte Espetacular (01/12/1996)', C),
    ], [], g_vinh), dias=[0]),
    faixa('Domingão do Faustão', '12:00', interleave([
        ('ypNch96GlvI', 12366, 'Domingão do Faustão (23/04/1995)', C),
        ('DDjNALX34xE', 5131, 'Domingão do Faustão (16/03/1997)', C),
        ('99PhgfSfG3Y', 2581, 'Domingão do Faustão (23/03/1997)', C),
        ('EeRBEgOjtSA', 2373, 'Domingão: Carlinhos Brown, Timbalada, Molejo (1995)', C),
        ('XqgLqbIvnj4', 6642, 'Domingão do Faustão (1997)', C),
    ], [], g_vinh), dias=[0]),
    faixa('Fantástico', '19:30', interleave([
        ('jm__Tfd2c4Q', 6225, 'Fantástico (1993, com intervalos)', C),
        ('uzhkrwaK8_8', 7694, 'Fantástico (10/09/1995)', C),
        ('S1pUWBq1ytQ', 7807, 'Fantástico (17/12/1995)', C),
        ('0izYCDpxnAY', 5010, 'Fantástico (23/04/1995)', C),
    ], [], g_vinh), dias=[0]),
    faixa('Domingo Maior', '22:00', interleave([
        ('XExNxn718fM', 3657, 'Brasil x Itália – final da Copa de 1994 (com intervalos)', C),
        ('UNQNsWQ-2GU', 8884, 'Criança Esperança (1996)', S),
    ], g_int_dom, g_vinh), dias=[0]),
]}

# =====================================================================
# SBT
# =====================================================================
s_int = chunks([
    ('AkJrVc7LzXM', 379, 'manhã de domingo 1995'), ('Pm6rrGabH0M', 665, 'SBT 1995'), ('35bVVxLj9E4', 538, 'SBT 1995'),
    ('IkWNeiljYNk', 243, 'SBT 22/06/1995'), ('gw5ptBCob3k', 254, 'SBT 15/08/1996'), ('-JBXI0XS-iM', 498, 'SBT 1996'),
    ('G7S0I6SFokk', 818, 'SBT 1997'), ('3PjC5mVsLsk', 290, 'SBT 20/08/1997'), ('KyMnT1gG0oA', 1416, 'SBT 1998'),
    ('AwZsR95lBwA', 1160, 'SBT 1998'), ('dHAQLYxEZ1U', 254, 'SBT 16/06/1998'), ('OQuhxKdG8TU', 764, 'SBT 1999'),
])
s_int_inf = chunks([
    ('PYtFt-rY2yc', 318, 'Sessão Desenho 1991'), ('tEH6C-Hb-VI', 252, 'Sessão Desenho 1993'),
    ('HM-bruyEqH8', 821, 'Chapolin/Chaves 16/01/1997'), ('O6h72e7aWPQ', 810, 'Chapolin/Chaves 15/01/1997'),
    ('p7FFeuKGW14', 836, 'Chapolin/Chaves 17/01/1997'), ('K6nqdZqiSiY', 531, 'Chaves – final de 1996'),
    ('cqANnKlnJls', 525, 'Carrossel 1995'), ('mDgQEdclWuE', 992, 'Chiquititas outubro 1999'),
])
s_int_noite = chunks([
    ('H_CAA4Vvl2Y', 1514, 'Sessão das Dez Especial 1996'), ('CiTtshdOV9k', 279, 'Sessão das Dez 1997'),
    ('bgISCNCOFys', 516, 'A Praça é Nossa 02/10/1999'), ('2ZHxc6y5GKE', 2033, 'A Praça é Nossa 18/07/1998'),
    ('fFZVOdUWGDk', 206, 'A Praça é Nossa/Sabadão 1997'), ('XSHbwkQT5Kg', 884, 'Cine Espetacular 2001'),
    ('3sOY24Gvx6c', 936, 'Qual É a Música 1999'), ('GGAy4uxvJgE', 1535, 'Tela de Sucessos 1999'),
])
s_int_dom = chunks([
    ('LL2S28bzs_0', 521, 'Domingo Legal 05/10/1997'), ('WcsBp-HCd0A', 1421, 'Sabadão Especial 1997'),
    ('yDW2F3A-t-w', 409, 'Sabadão 18/09/1999'),
])
s_vinh = {'id': 'pgMhcFqVOJM', 'titulo': 'Vinheta de intervalo SBT', 'dur': 15, 'inicio': 0, 'fim': 15}

sbt = {'numero': 4, 'nome': 'SBT', 'cor': '#f2c200', 'faixas': [
    faixa('Madrugada – Jô Soares / TJ Brasil', '00:00', interleave([
        ('H6P-XgdSEEs', 3902, 'Jô Soares Onze e Meia (03/05/1996)', S),
        ('q_qDtIThM2s', 2905, 'TJ Brasil com Boris Casoy (12/05/1994)', C),
        ('Dp60ONm8tME', 3746, 'Jô Soares Onze e Meia (06/10/1997)', S),
        ('-uCEFYOwfYU', 1577, 'Jô Soares Onze e Meia – Barros de Alencar (10/12/1996)', S),
        ('5RNDX2CyDGI', 4461, 'Jô Soares Onze e Meia – Roberto Carlos (1995)', S),
        ('yEMlDhjwpmE', 3392, 'Aqui Agora (08/04/1994)', C),
    ], s_int_noite, s_vinh)),
    faixa('Bom Dia & Cia', '06:00', interleave([
        ('Lts97ITjkpY', 890, 'Bom Dia & Cia com Eliana (1996)', S),
        ('leK4wJPytvc', 991, 'Bom Dia & Cia com Eliana (1996)', S),
        ('lXNtCtJ0n9o', 1285, 'Bom Dia & Cia com Eliana (1996)', S),
        ('ZLvoUWeIxDM', 535, 'Bom Dia & Cia (1996)', S),
        ('ljpkm8hpoTg', 2108, 'Show Maravilha (1991)', S),
        ('iciYzYLfcrs', 2826, '2 anos de Show Maravilha (1989)', S),
        ('tt6JNa1gGKU', 1436, 'Show Maravilha – estreia (1987)', S),
    ], s_int_inf, s_vinh), dias=[1, 2, 3, 4, 5, 6]),
    faixa('Disney Club / TV Cruj', '09:00', interleave([
        ('EuPrQ_B3plc', 1205, 'Disney Club – primeiro episódio (1997)', S),
        ('2BGY9xGhoMo', 1858, 'Disney Club / TV Cruj (05/02/1999)', C),
        ('Azndyt7WI-0', 2187, 'Disney Club / TV Cruj (24/08/2000)', C),
        ('R8pfLJBv2EM', 3609, 'Disney Club / TV Cruj (21/09/2000)', C),
        ('-QqDj_sJZl4', 2436, 'Disney Club / TV Cruj (09/01/2001)', C),
        ('G1xr7kyqOcc', 488, 'Disney Club / TV Cruj (fev/2000)', C),
        ('J_1oBWAUNlI', 2831, 'TV Cruj – programa completo com desenhos', C),
        ('AFhWLGz__ew', 922, 'TV Cruj – último episódio da 1ª fase (2001)', S),
        ('Zt2eghQQ748', 1614, 'TV Cruj – episódio especial', S),
        ('F19a936KvJw', 900, 'TV Cruj – especial de 5 anos (27/04/2002)', S),
        ('htszeGr51UQ', 1128, 'TV Cruj – Chroma Key & Parapastel (2001)', S),
        ('HGaXT8BEYsA', 6592, 'Disney Club – Especial de Natal (1997)', C),
    ], s_int_inf, s_vinh), dias=[1, 2, 3, 4, 5, 6]),
    faixa('Chiquititas (reprise)', '12:00', interleave([
        ('oth2jwKiZq0', 2333, 'Chiquititas – capítulo 598', S),
        ('V-VIR0aUQPE', 1328, 'Chiquititas no Domingo Legal (1997)', S),
    ], s_int_inf, s_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Fantasia', '13:00', interleave([
        ('EU131ql47KE', 6153, 'O primeiro Fantasia (1997)', C),
        ('Ydc46oH_FL0', 6867, 'Fantasia (19/01/1998)', C),
        ('-5cobDEgFFo', 2635, 'Fantasia com Jackeline Petkovic', S),
        ('264xDgDiQp4', 3283, 'Último programa Fantasia', S),
        ('Xkz9ru4HcYo', 1180, 'Fantasia com Carla Perez', S),
    ], s_int, s_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Programa Livre', '15:00', interleave([
        ('8UhZE2-SCrI', 2309, 'Programa Livre com Mamonas Assassinas (1995)', S),
        ('4bUqxXqYFUg', 2917, 'Programa Livre com RPM (25/03/1992)', S),
        ('0PmHkyJN3hE', 1196, 'Intervalos do Programa Livre (30/11/1995)', C),
        ('Z_1fyMUpzZg', 513, 'Intervalos do Programa Livre (1996)', C),
    ], s_int, s_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Aqui Agora', '17:00', interleave([
        ('1iQDOo6M1ls', 4217, 'Aqui Agora (janeiro de 1994)', C),
        ('yEMlDhjwpmE', 3392, 'Aqui Agora (08/04/1994)', C),
        ('zWAWnu8rb18', 718, 'Aqui Agora – O adeus a Ayrton Senna (1994)', S),
        ('kInUXtbwEms', 2921, 'Copa 94: TJ Brasil e Aqui Agora – Brasil na final', C),
    ], s_int, s_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('TJ Brasil', '19:00', interleave([
        ('q_qDtIThM2s', 2905, 'TJ Brasil com Boris Casoy (12/05/1994)', C),
        ('TAwHi65FpNY', 444, 'TJ Brasil – trecho (maio de 1992)', S),
    ], s_int, s_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('Programa do Ratinho', '20:00', interleave([
        ('UvLUEHeZFXo', 6120, 'Programa do Ratinho (08/10/1998)', C),
        ('ptpaoWzpjys', 4767, 'Programa do Ratinho (09/09/1998)', C),
        ('uQLBDT_rzqI', 3931, 'Programa do Ratinho (12/10/1998)', C),
        ('9GKgJmUHHlE', 3586, 'Programa do Ratinho (10/10/1998)', C),
        ('K4t9n6xr3j0', 3750, 'Programa do Ratinho (26/09/1998)', C),
    ], s_int, s_vinh), dias=[1, 2, 3, 4, 5]),
    faixa('A Praça é Nossa', '22:00', interleave([
        ('93XTCu9Smcg', 3763, 'A Praça é Nossa (1998)', S),
        ('cf1e5I83FgU', 3186, 'A Praça é Nossa (01/02/1990)', S),
        ('EmreVXdExAA', 894, 'A Praça é Nossa – trechos (1996)', S),
        ('XyhFhnBjeMI', 443, 'A Praça é Nossa – O Profeta (Ronald Golias, 1996)', S),
    ], s_int_noite, s_vinh), dias=[1, 2, 3, 4, 5, 6]),
    # Sábado
    faixa('Passa ou Repassa / Fantasia', '12:00', interleave([
        ('SPYEDjxczww', 7785, 'Passa ou Repassa: Disney Club x Chiquititas + Fantasia', C),
        ('8RqyXTl688s', 1008, 'Topa Tudo por Dinheiro (19/02/1995)', S),
        ('Nqw6oXUijJM', 1085, 'Topa Tudo por Dinheiro (30/04/1995)', S),
    ], s_int, s_vinh), dias=[6]),
    faixa('Sábado à noite', '19:00', interleave([
        ('DzASUroDpZU', 5949, 'Topa Tudo por Dinheiro (08/09/1996)', C),
        ('Gi2rLJoY5sk', 2356, 'Jô Soares entrevista Hebe Camargo', S),
    ], s_int_dom, s_vinh), dias=[6]),
    # Domingo
    faixa('Domingo de manhã', '06:00', interleave([
        ('ljpkm8hpoTg', 2108, 'Show Maravilha (1991)', S),
        ('HGaXT8BEYsA', 6592, 'Disney Club – Especial de Natal (1997)', C),
    ], s_int_inf, s_vinh), dias=[0]),
    faixa('Domingo Legal', '11:00', interleave([
        ('Y7bvTt2o910', 9519, 'Domingo Legal com Gugu (17/08/1997)', C),
        ('XBHxdTflFqE', 5711, 'Domingo Legal (08/08/1993)', C),
        ('aMs472pwa_U', 3716, 'Domingo Legal – trechos (1997)', S),
    ], s_int_dom, s_vinh), dias=[0]),
    faixa('Programa Silvio Santos', '18:00', interleave([
        ('DzASUroDpZU', 5949, 'Topa Tudo por Dinheiro (08/09/1996)', C),
        ('TS8_hKB-qSA', 5919, 'Show do Milhão – Especial do Milênio (02/01/2000)', C),
        ('SYjmsTN-M3M', 5376, 'Topa Tudo por Dinheiro (1997)', C),
        ('SD3xOyNOQSg', 2548, 'Show do Milhão (11/06/2000)', C),
        ('y6pBYny-Wzs', 4723, 'Topa Tudo por Dinheiro (01/03/1998)', C),
        ('XI4k-z6b01Q', 2984, 'Show do Milhão (10/09/2000)', C),
        ('v8VOc-h6c0g', 3648, 'Topa Tudo por Dinheiro – Prog. 421 (30/05/1999)', C),
    ], s_int_dom, s_vinh), dias=[0]),
]}

# =====================================================================
# MTV
# =====================================================================
m_int = chunks([
    ('pv4TB9vj8w8', 613, 'MTV 1997'), ('m_JDGrHICT4', 607, 'MTV outubro 1997'), ('Pfxq-lM4hYk', 512, 'MTV 1991'),
    ('euUDt1Oj4rE', 498, 'MTV 1998'), ('w5s7lWHcl6s', 367, 'MTV 1998'), ('-pjLW-Ga54M', 858, 'MTV 1998'),
    ('Qa34DE7x1m4', 654, 'MTV 1998'), ('zJHy9R4BQBM', 1370, 'MTV 1998'), ('Q6lJor6g6c0', 1100, 'MTV 1999'),
    ('VUzz1QQMDZc', 429, 'MTV 1999'), ('WGFz7LulLgE', 1995, 'MTV 1999'), ('TrmdRu9sGM4', 234, 'MTV 1995'),
    ('OwacvCNed0U', 159, 'MTV 1993'), ('jQJ9AsloL7A', 431, 'MTV 1991'),
])
m_vinhetas = chunks([('fw9LQYCa6NA', 485, 'MTV Brasil')], size=40, label='Vinheta')
m_vciclo = itertools.cycle(m_vinhetas)


def mtv_seq(programas, intervalos=m_int):
    seq = []
    for p in interleave(programas, intervalos):
        seq.append(p)
        if not p['titulo'].startswith('Intervalo'):
            seq.append(dict(next(m_vciclo)))
    return seq


def fita(vid, dur, nome, bloco=2400):
    """Divide uma fita longa de clipes em blocos de ~40 min."""
    n = max(1, round(dur / bloco))
    step = dur / n
    return [(vid, int(step), f'{nome} – bloco {k + 1}/{n}', C) for k in range(n)], [
        (int(k * step), int((k + 1) * step) if k < n - 1 else dur) for k in range(n)]


def fitas_para_programas(lista):
    progs = []
    for vid, dur, nome in lista:
        blocos, cortes = fita(vid, dur, nome)
        for (v, d, t, c), (a, b) in zip(blocos, cortes):
            progs.append({'id': v, 'titulo': t, 'dur': b - a, 'inicio': a, 'fim': b})
    return progs


def seq_fitas(lista):
    seq = []
    ic = itertools.cycle(m_int)
    for p in fitas_para_programas(lista):
        seq += [p, dict(next(ic)), dict(next(m_vciclo))]
    return seq


mtv = {'numero': 32, 'nome': 'MTV', 'cor': '#ffffff', 'faixas': [
    faixa('Madrugada de clipes', '00:00', seq_fitas([
        ('WboxXvJnLC8', 15668, 'Clipes – fita MTV 1997 nº 1'),
        ('QeXOqXiNQOE', 20679, 'Clipes – fita MTV 1997 nº 3'),
        ('c1UYwNf-o9E', 18149, 'Clipes – fita MTV 1997 nº 4'),
        ('jAPPsDYJirU', 12854, 'Clipes – fita MTV 1997/98'),
    ])),
    faixa('Clipes da manhã', '06:00', seq_fitas([
        ('88sJZgseqq0', 17571, 'Clipes – fita MTV 1998 (com Chico Science)'),
        ('GvAFETxuJBE', 15014, 'Clipes – fita MTV 1998/2000'),
        ('OQXTDSzP2Ag', 22177, 'Clipes – Rock Brasil MTV 2000/01'),
    ])),
    faixa('Disk MTV / Top 20 Brasil', '12:00', mtv_seq([
        ('cPjZroz22z0', 2992, 'Disk MTV (10/08/2000, íntegra)', C),
        ('1Z0XpydWS10', 3233, 'Top 20 Brasil (1991)', C),
        ('VIqlDg24REU', 2472, 'Disk MTV com Sarah Oliveira (15/11/2000)', C),
        ('wS0rei_5c-M', 1306, 'Disk MTV com Legião Urbana (1994)', C),
        ('9_fYts1h2lY', 909, 'Disk MTV com Chico Science & Nação Zumbi (1994)', C),
        ('h_HZzskxTjs', 849, 'Disk MTV especial – despedida de Sabrina Parlatore (2000)', C),
    ])),
    faixa('Rock Brasil ao vivo – Luau, Supernova e MTV na Estrada', '14:00', mtv_seq([
        ('VcHA_uka9x0', 2732, 'Charlie Brown Jr. no Luau MTV (1999)', C),
        ('XsOzWtNTpCU', 2838, 'O Rappa – Luau MTV (2000)', C),
        ('1vLyD3xH6xw', 2863, 'Raimundos – Balada MTV (1999)', C),
        ('BiEbMR7gVI4', 1329, 'Los Hermanos – show em São Paulo, MTV (1999)', C),
        ('VkPUIJnCoMs', 2843, 'Planet Hemp – MTV ao vivo (2000)', C),
        ('iV1bdXikMlQ', 3208, 'Mamonas Assassinas – MTV na Estrada (1996)', C),
        ('MEHMuKTG8Ro', 2684, 'Skank – MTV ao vivo (1994)', C),
        ('kXlRCQGC_Uo', 1749, 'Sepultura – MTV na Estrada (1996)', C),
        ('2CCps9BvoDU', 1722, 'Charlie Brown Jr. – Supernova MTV (2001)', C),
        ('nZMAsVDSnRA', 2943, 'Raimundos – Luau MTV', C),
        ('_KlWGmfg6CI', 2471, 'O Rappa – Luau MTV (2004)', C),
        ('j-3ID94rpdk', 3023, 'Los Hermanos – Luau MTV', C),
        ('wjFwsNFwl1o', 2996, 'Pato Fu – Luau MTV (2003)', C),
        ('BLssqx9jvnA', 1656, 'Natiruts – Luau MTV', C),
        ('KYwnso1qqFw', 1882, 'Raimundos – Supernova MTV (2001)', C),
        ('Riv4sElE93g', 1332, 'Sepultura – MTV na Estrada (1998)', C),
        ('D3602NQ8zeM', 1377, 'Charlie Brown Jr. – Garagem do Edgard (2004)', C),
        ('Jv9s6yEvn0U', 958, 'Cássia Eller – Supernova MTV (2001)', C),
    ])),
    faixa('Programas da tarde – Barraco, Rock Gol, Piores Clipes', '17:00', mtv_seq([
        ('RETCFe-vNks', 3946, 'Barraco MTV (1997)', C),
        ('1FjoM2PI96g', 1216, 'Final do MTV Rock e Gol 98 (22/05/1998)', C),
        ('gZW3dqX7nh4', 2428, 'Piores Clipes do Mundo (out/2001)', C),
        ('7F-0MdLylXA', 1994, 'Hermes & Renato – 1ª temporada', C),
        ('flwyhIPz0E8', 2984, 'Barraco MTV (1996) – cantar em inglês x português', C),
        ('rvLWrND9ZCw', 1155, 'Rock e Gol 1997 – Viper x MTV Team', C),
        ('51RRHxoPBXo', 2471, 'Lado B (2000)', C),
        ('zSDOtErURAk', 1162, 'Piores Clipes do Mundo – com a banda Garagem (1999)', C),
        ('bAEPGVzeins', 2731, 'Fúria Metal – Especial Super Metal Festival (1994)', C),
        ('RZluy_y5iTA', 2174, 'Gordo a Go-Go – Sérgio Mallandro e Bozo (2000)', C),
        ('LlWhpuUAxys', 522, 'MTV Rock e Gol 1998 – melhores momentos', C),
        ('Kj-U4-9vo0U', 2679, 'Romance MTV (1997)', C),
        ('OrhMDE6oVhk', 1264, 'Hermes e Renato – programa completo (2004)', C),
        ('EpDkDarM8CY', 638, 'Festa MTV (1995)', C),
        ('K1dZI-Ten7Y', 909, 'Aglomerado + comerciais (1995)', C),
    ])),
    faixa('Especial bandas nacionais', '20:00', mtv_seq([
        ('dBfXB279W2U', 2699, 'Charlie Brown Jr. – Especial MTV (2003)', C),
        ('WiFxAVJcTOk', 4077, 'Planet Hemp – documentário + show MTV (2000)', C),
        ('LB8tugjfYqM', 1251, 'Racionais MC\'s no Yo! MTV (1994)', C),
        ('TEGSHSUGwxw', 2824, 'Skank – lançamento de Samba Poconé na MTV (1996)', C),
        ('r5bxeKbliOM', 2658, 'Chico Science & Nação Zumbi (1994)', C),
        ('w0hVkyhs36M', 1322, 'Titãs no Gás Total (1995)', C),
        ('Zo4auMvNqJI', 2691, 'Racionais MC\'s – entrevista completa ao Yo! MTV', C),
        ('y_uCYLNZGNs', 3001, 'Gordo a Go-Go – Raimundos + Felinas (2001)', C),
        ('6ZIXCQfBAW0', 1168, 'Sepultura no Fúria MTV (1997)', C),
        ('Z2S3WlqMyr4', 2947, 'Yo! Especial Sabotage (2003)', C),
        ('4SN9q70C9-g', 666, 'Mr. Catra, Dr. Rocha e DJ Edgar no Yo! MTV Raps (1996)', C),
        ('ZTEF8dSAh-s', 5220, 'Charlie Brown Jr. – Família MTV com Chorão (2005)', C),
    ])),
    faixa('Acústico MTV', '22:00', mtv_seq([
        ('uO66M52Yp-A', 2102, 'Acústico MTV – Barão Vermelho (1991)', C),
        ('Df4rsdTRgb4', 4585, 'Acústico MTV – Titãs (1997)', C),
        ('LtsAiAbeFvI', 4592, 'Acústico MTV – Legião Urbana (1992)', C),
        ('TVB5xB_K29c', 5000, 'Acústico MTV – Cidade Negra (2002)', C),
        ('YYJLTtuibFg', 5006, 'Acústico MTV – Gal Costa (1997)', C),
        ('L-DM4eL2Cqs', 4547, 'Acústico MTV – O Rappa (2005)', C),
        ('6ObczHX7ufI', 4259, 'Acústico MTV – Charlie Brown Jr. (2003)', C),
        ('9BgiIfaXTtA', 3955, 'Acústico MTV – Engenheiros do Hawaii (2004)', C),
        ('6yzvj5fZGi8', 5037, 'Acústico MTV – Ira! (2004)', C),
        ('15JIaQE_Zwo', 3455, 'Acústico MTV – Capital Inicial (2000)', C),
        ('FNCR0x81-4I', 4235, 'Acústico MTV – Kid Abelha (2002)', C),
    ])),
    faixa('Video Music Brasil', '20:00', mtv_seq([
        ('5MR-19xyts0', 4365, 'MTV Video Music Brasil 1996', C),
        ('EUIJqY-oEuU', 3601, 'MTV Video Music Brasil 1997', C),
        ('QRTEBy5hifA', 3610, 'MTV Video Music Brasil 1998', C),
        ('qL27HOa3YWg', 6430, 'MTV Video Music Brasil 1999', C),
        ('gVrkA4CQT2A', 1365, 'Primeiro VMB – trecho (1995)', C),
    ]), dias=[6]),
]}

# =====================================================================
# FOX KIDS
# =====================================================================
f_int = chunks([
    ('CkLgYncKEuY', 1441, 'chamadas Fox Kids 1998'), ('VhJy1wkohqA', 818, 'Fox Kids fim de 1999'),
    ('KLt0IwV-UCQ', 566, 'Fox Kids Brasil'), ('HzUBLPw8nbI', 1766, 'comerciais Fox Kids'),
    ('_lVHEIRzTQc', 514, 'chamadas Fox Kids 2001-02'), ('XDAtmmLfJrg', 351, 'chamadas Fox Kids 2003'),
    ('wEQMDGBm55E', 445, 'Fox Kids 2002'), ('Izuzmb0G1g4', 229, 'Fox Kids 2001-02'), ('GtxnEEdVyXA', 199, 'chamadas Fox Kids 2002'),
], size=150)
f_vinh = {'id': 'N-ZaPyPyC10', 'titulo': 'Vinheta Fox Kids', 'dur': 5}

PR = [
    ('4KvSW6q6dSI', 1244, 'Power Rangers – O Dia da Mudança'), ('7NNhvbdJWXg', 1309, 'Power Rangers – A Discórdia'),
    ('LqwJMXkmZkE', 1298, 'Power Rangers – Segunda Chance'), ('ygWC_4XeScI', 1298, 'Power Rangers – Os Power Rangers Mutantes'),
    ('QQhsQCalhAk', 1216, 'Power Rangers – Luz Branca, parte 1'), ('QrsH4Ox-IyI', 1197, 'Power Rangers – Luz Branca, parte 2'),
    ('uRU4SUqAFW8', 1269, 'Power Rangers Zeo – O Retorno de Billy'), ('-d974NQ5nxU', 1238, 'Power Rangers Zeo – O Ranger Dourado'),
    ('ruUeCw9MERs', 1238, 'Power Rangers Zeo – Um Pequeno Problema'), ('LwbSCbyns6w', 1248, 'Power Rangers Zeo – Volta ao Lar'),
    ('HKX0h_UrwhA', 1249, 'Power Rangers Zeo – Um Mistério para Todos'), ('E15fg3DS-vo', 1218, 'Power Rangers Zeo – Época de Lembrar'),
    ('QZHJzmAQoKE', 1230, 'Power Rangers no Espaço – A Volta do Antigo Ranger Azul'),
    ('-7-huqSdV9A', 1230, 'Power Rangers no Espaço – A Amiguinha de Carlos'),
    ('eNCVeUsY-hc', 1261, 'Power Rangers no Espaço – Contagem Regressiva 2'),
]
HEROIS = [
    ('YuQKUNek0mc', 1278, 'VR Troopers – A Batalha Começa'), ('tk6u9J08Bus', 1248, 'VR Troopers – Episódio 3'),
    ('vyRtrPGpb68', 1278, 'VR Troopers – Episódio 12'), ('j-eiMHUhIU0', 1279, 'VR Troopers – T2 Episódio 4'),
    ('RcOKAXMo3PM', 1280, 'VR Troopers – T2 Episódio 8'),
    ('1XYJVYREysg', 1224, 'Big Bad Beetleborgs – Episódio 40'), ('9M5xuhtyi3Q', 1223, 'Big Bad Beetleborgs – Episódio 51'),
    ('tOlty6PHC-k', 1222, 'Big Bad Beetleborgs – Episódio 52'), ('hKn-YAyAhc8', 1222, 'Big Bad Beetleborgs – Episódio 53'),
    ('oOv1_zYm6x0', 1253, 'Beetleborgs Metallix – Episódio 11'), ('QyT5zj0Lu3M', 1252, 'Beetleborgs Metallix – Episódio 18'),
    ('1LXF6QKzz9Y', 1231, 'Masked Rider – Super Ouro, parte 2'),
]
DESENHOS = [
    ('q658njNqm30', 1327, 'O Fantástico Mundo de Bobby – Visitando a Tia Ruth'),
    ('HISfYhRkUz8', 1346, 'O Fantástico Mundo de Bobby – A Vingança do Dr. Noo'),
    ('Q59AZLrTFdY', 1272, 'O Fantástico Mundo de Bobby – O Mistério da Bola de Lama'),
    ('Nrfrtcjh51k', 1278, 'O Fantástico Mundo de Bobby – O Grande Susto de Bobby'),
    ('YW3UX8wnkIo', 697, 'Eek! The Cat – Truque nas Estrelas'), ('awlmLypSrBM', 599, 'Eek! The Cat – Eek Vai para o Inferno'),
    ('cYQnwp05Ttc', 1220, 'A Vida com Louie – Faça ou Não Faça'),
    ('4h0PbyBfkDM', 1276, 'Tartarugas Ninja – Episódio 1'), ('vh-mbgvAskI', 1238, 'Tartarugas Ninja (dublagem original)'),
    ('Ox9cuYkXI6E', 1243, 'Tartarugas Ninja – A Volta do Destruidor'),
]
MARVEL = [
    ('PHgaL9KVJpo', 1647, 'Homem-Aranha – A Noite do Lagarto'), ('YFHMhNi3GKc', 1197, 'Homem-Aranha (1994) – Episódio 2'),
    ('h94gt8FGO3Y', 1228, 'Homem-Aranha (1994) – Episódio 3'), ('fruHQAoiF8Q', 1204, 'Homem-Aranha – A Ameaça de Mysterio'),
    ('MYI5Y-TMHko', 1230, 'Homem-Aranha – O Gato'), ('8wiG8N9jlnw', 1257, 'Homem-Aranha – A Rainha Vampira'),
    ('EBpHPGqrBl4', 1199, 'Homem-Aranha – Os Seis Atacam Novamente'),
    ('2Oe4umkZrg4', 1353, 'Homem de Ferro – Ferro Forjado ao Fogo, parte 1'),
    ('c6LOXJblWC4', 1388, 'Homem de Ferro – Desmontado'), ('LwCeuWEkPME', 1356, 'Homem de Ferro – Olhe para a Luz'),
    ('JLl0omxwVXc', 1153, 'Quarteto Fantástico – A Invasão dos Super Skrull'),
]
ANIMES = [
    ('Wh0Aw5B9IQE', 1348, 'Medabots – Picado por um Metabee'), ('nswqlNX5rB8', 1338, 'Medabots – Episódio 1'),
    ('qsywEyIbWGk', 1337, 'Medabots – O Lendário Meda Lutador'), ('sFpdOse8PNU', 1338, 'Medabots – O Velho e o Monstro do Lago'),
    ('rVFvlC1Bcno', 1191, 'Monster Rancher – Bucky'),
]
GOOSE = [
    ('b7AAtgU4OJw', 3631, 'Goosebumps – A Garota que Gritava Monstro e mais'),
    ('_NkxfX6ijYQ', 3627, 'Goosebumps – Sorria e Morra e mais'),
    ('zwcWfj8mJWo', 3665, 'Goosebumps – Bem-vindos ao Acampamento dos Pesadelos e mais'),
    ('xy7UTwxWFWk', 3662, 'Goosebumps – Episódios sobre fantasmas'),
    ('1eIcpm6dS5A', 1223, 'Goosebumps – Diga Queijo e Morra'),
]


# Séries em ordem: cada uma segue playlists do YouTube (índices 0-based, inclusive).
# O player resolve os IDs da playlist em tempo real e passa o próximo episódio a cada exibição,
# continuando de um dia para o outro (contador por faixa).
_EPS = dict(l.split('=', 1) for l in open(AQUI / 'episodios.txt', encoding='utf-8').read().split())
_EPS = {k: v.split(',') for k, v in _EPS.items()}
# Episódios em ordem (extraídos das playlists e ordenados pelo número do episódio no título).
SERIES = {
    'MMPR':   {'titulo': 'Power Rangers Mighty Morphin', 'dur': 1218, 'ids': _EPS['MMPR']},
    'ZEO':    {'titulo': 'Power Rangers Zeo / Turbo', 'dur': 1250, 'ids': _EPS['ZEO']},
    'BEETLE': {'titulo': 'Big Bad Beetleborgs', 'dur': 1230, 'ids': _EPS['BEETLE']},
    'VR':     {'titulo': 'VR Troopers', 'dur': 1277, 'ids': _EPS['VR']},
    'ARANHA': {'titulo': 'Homem-Aranha (1994)', 'dur': 1210, 'ids': _EPS['ARANHA']},
    'BOBBY':  {'titulo': 'O Fantástico Mundo de Bobby', 'dur': 1275, 'ids': _EPS['BOBBY']},
    'EEK':    {'titulo': 'Eek! The Cat', 'dur': 800, 'ids': _EPS['EEK']},
    'FERRO':  {'titulo': 'Homem de Ferro (1994)', 'dur': 1365, 'ids': ['2Oe4umkZrg4', 'c6LOXJblWC4', 'LwCeuWEkPME']},
}


def janela(inicio, fim):
    h = lambda s: int(s[:2]) * 3600 + int(s[3:]) * 60
    return (h(fim) if fim != '24:00' else 86400) - h(inicio)


def grade_series(seq_series, inicio, fim):
    """Preenche a faixa exatamente: episódio, intervalo, vinheta... e completa com intervalos até o fim."""
    alvo = janela(inicio, fim)
    ic = itertools.cycle(f_int)
    out, t, k = [], 0, 0
    while True:
        key = seq_series[k % len(seq_series)]
        bloco = [{'serie': key, 'titulo': SERIES[key]['titulo'], 'dur': SERIES[key]['dur']}, dict(next(ic)), dict(f_vinh)]
        d = sum(b['dur'] for b in bloco)
        if t + d > alvo:
            break
        out += bloco; t += d; k += 1
    while t < alvo:                       # completa com intervalos (último cortado)
        b = dict(next(ic)); falta = alvo - t
        if b['dur'] > falta:
            b['dur'] = falta; b['fim'] = b['inicio'] + falta
        out.append(b); t += b['dur']
    return out


foxkids = {'numero': 41, 'nome': 'FOX KIDS', 'cor': '#ff7a00', 'faixas': [
    faixa('Madrugada Fox Kids (reprises)', '00:00', grade_series(['BOBBY', 'VR', 'MMPR', 'BEETLE', 'ARANHA'], '00:00', '06:00')),
    faixa('O Fantástico Mundo de Bobby', '06:00', grade_series(['BOBBY'], '06:00', '08:00')),
    faixa('VR Troopers', '08:00', grade_series(['VR'], '08:00', '10:00')),
    faixa('Power Rangers Mighty Morphin', '10:00', grade_series(['MMPR'], '10:00', '12:00')),
    faixa('Eek! The Cat + Bobby (reprise)', '12:00', grade_series(['EEK', 'BOBBY'], '12:00', '14:00')),
    faixa('Homem-Aranha', '14:00', grade_series(['ARANHA'], '14:00', '16:00')),
    faixa('Big Bad Beetleborgs', '16:00', grade_series(['BEETLE'], '16:00', '18:00')),
    faixa('Power Rangers Zeo / Turbo', '18:00', grade_series(['ZEO'], '18:00', '20:00')),
    faixa('Noite do Goosebumps', '20:00', interleave([(a, b, c, S) for a, b, c in GOOSE], f_int, f_vinh, parte_max=1300)),
    faixa('Sessão Marvel – Homem de Ferro + Homem-Aranha (reprise)', '22:00', grade_series(['FERRO', 'ARANHA'], '22:00', '24:00')),
]}

# =====================================================================
# TELECURSO (mantém o formato antigo, loop único)
# =====================================================================
old = json.loads(OUT.read_text(encoding='utf-8'))
telecurso = next(c for c in old['canais'] if c['numero'] == 2)

grade = {
    '_comentario': (
        'Grade da TV 90 local. Cada canal tem "faixas" de horário (inicio HH:MM, opcional "dias": 0=domingo … 6=sábado). '
        'Dentro de uma faixa os itens rodam em loop, sincronizados com o relógio, e a cada dia a faixa continua de onde parou '
        'no dia anterior. "dur" = duração em segundos; "inicio"/"fim" recortam um trecho do vídeo. Canais com "itens" '
        '(sem faixas) rodam um loop único a partir da meia-noite. Arquivo gerado por build_grade.py.'),
    'series': SERIES,
    'canais': [telecurso, sbt, globo, mtv, foxkids],
}
OUT.write_text(json.dumps(grade, ensure_ascii=False, indent=1), encoding='utf-8')

# ---- relatório ----
for c in grade['canais']:
    if 'faixas' not in c:
        print(f"{c['numero']:>2} {c['nome']}: loop {sum(i['dur'] for i in c['itens'])/3600:.1f}h")
        continue
    ids = {i.get('id') or i.get('serie') for f in c['faixas'] for i in f['itens']}
    tot = sum(i['dur'] for f in c['faixas'] for i in f['itens'])
    print(f"{c['numero']:>2} {c['nome']}: {len(c['faixas'])} faixas, {len(ids)} vídeos, {tot/3600:.1f}h de conteúdo")
