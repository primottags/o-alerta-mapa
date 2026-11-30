import sys, re, json, geopandas as gpd
G=sys.argv[1]; out=sys.argv[2]
s=gpd.read_file(G,layer='Setores').to_crs(4326)
s=s[s['TIPOLO_G1'].isin(['Inundação','Alagamento'])]
r=gpd.read_file(G,layer='Rios').to_crs(4326)
r['Nome']=r['Nome'].str.replace(r'\s+',' ',regex=True).str.strip()
r.loc[r['Nome'].str.upper()=='CANAL DO UNA','Nome']='Canal do Una'
r.loc[r['Nome']=='Canal da Berardo Sayão','Nome']='Canal da Bernardo Sayão'
r['geometry']=r.geometry.line_merge() if hasattr(r.geometry,'line_merge') else r.geometry
r=r.cx[-48.53:-48.40,-1.50:-1.33]
T=float(sys.argv[3]) if len(sys.argv)>3 else 0.0001
def ring(c): return [[round(y,5),round(x,5)] for x,y in c]
setores=[]
for _,f in s.iterrows():
  g=f.geometry.simplify(T,preserve_topology=True)
  polys=list(g.geoms) if g.geom_type.startswith('Multi') else [g]
  local=re.sub(r'^Bairros?:\s*','',str(f['LOCAL'])).strip().rstrip('.')
  for p in polys:
    setores.append(dict(codigo=f['NUM_SETOR'].replace('PA_BELEM_','').replace('_CPRM',''),nome=local,grau=f['GRAU_RISCO'],tipologia=f['TIPOLO_G1'],pessoas=int(f['NUM_PESS'] or 0),imoveis=int(f['NUM_EDIF'] or 0),poligono=ring(p.exterior.coords)))
canais=[]
from shapely.ops import unary_union, linemerge
for nome,grp in r.groupby('Nome'):
  u=unary_union(list(grp.geometry))
  g=linemerge(u) if u.geom_type=='MultiLineString' else u
  g=g.simplify(T)
  for g in [g]:
    for l in (g.geoms if g.geom_type.startswith('Multi') else [g]):
      if l.length>0.0008: canais.append(dict(nome=nome,linha=ring(l.coords)))
hdr='''// Gerado por scripts/sgb2ts.py — NÃO editar à mão.
// Fonte: Serviço Geológico do Brasil (SGB/CPRM). Setorização de áreas de risco geológico: Belém, Pará — Revisita 2021.
// https://rigeo.sgb.gov.br/handle/doc/20761.3 · Setores de inundação/alagamento (risco Alto e Muito Alto) e drenagens mapeadas.
'''
ts=hdr+'''
export type SetorRisco = { codigo: string; nome: string; grau: "Alto" | "Muito Alto"; tipologia: "Inundação" | "Alagamento"; pessoas: number; imoveis: number; poligono: [number, number][] };
export type Canal = { nome: string; linha: [number, number][] };

export const FONTE_RISCO = { titulo: "SGB/CPRM — Setorização de Risco, Belém (revisita 2021)", url: "https://rigeo.sgb.gov.br/handle/doc/20761.3" };

export const SETORES_RISCO: SetorRisco[] = '''+json.dumps(setores,ensure_ascii=False,separators=(',',':'))+''';

export const CANAIS_SGB: Canal[] = '''+json.dumps(canais,ensure_ascii=False,separators=(',',':'))+''';
'''
open(out,'w').write(ts); print(len(setores),len(canais),len(ts)//1024,'KB')
