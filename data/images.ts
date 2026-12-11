const assets: Record<string, { src: string; alt: string; position?: string }> = {
  skinMacro: { src: 'campaign/skin-macro', alt: 'Zbliżenie twarzy z naturalną teksturą skóry i piegami', position: '52% 43%' },
  purplePortrait: { src: 'campaign/purple-portrait', alt: 'Portret kobiety w świetle z fioletowym akcentem', position: '50% 40%' },
  serum: { src: 'campaign/serum', alt: 'Dłoń z pipetą i kroplą serum', position: '50% 44%' },
  liquid: { src: 'campaign/liquid', alt: 'Pęcherzyki na fioletowej powierzchni płynu' },
  gloss: { src: 'campaign/gloss', alt: 'Portret kampanijny prezentujący rytuał pielęgnacji', position: '53% 37%' },
  studio: { src: 'studio/clinic', alt: 'Łóżko zabiegowe w jasnym gabinecie', position: '50% 46%' },
  room: { src: 'studio/light-treatment-room', alt: 'Gabinet kosmetologiczny z lampą i łóżkiem zabiegowym', position: '50% 56%' },
  studioDetail: { src: 'studio/clinical-care', alt: 'Kosmetolożka podczas pracy w gabinecie' },
  marta: { src: 'team/editorial-portrait-01', alt: 'Ilustracyjny czarno-biały portret uśmiechniętej kobiety', position: '50% 33%' },
  julia: { src: 'team/editorial-portrait-02', alt: 'Ilustracyjny czarno-biały portret kobiety', position: '50% 29%' },
}

const treatmentFiles: Record<string, string> = {
  'hydrating-facial': 'hydrating-facial-closeup',
  'hydrogen-cleansing': 'cleansing-device',
  regeneration: 'regeneration-closeup',
}

const treatmentPositions: Record<string, string> = {
  consultation: '57% 50%',
  'hydrating-facial': '48% 55%',
  'hydrogen-cleansing': '49% 55%',
  regeneration: '52% 48%',
  kobido: '58% 47%',
  'lash-lifting': '49% 53%',
  'eyebrow-styling': '50% 37%',
  'sensitive-skin': '45% 59%',
  'signature-treatment': '50% 56%',
}

export function getImage(name: string) {
  const asset = assets[name]
  return asset ? { ...asset, src: '/images/' + asset.src + '.webp' } :
    { src: '/images/treatments/' + (treatmentFiles[name] ?? name) + '.webp', alt: '', position: treatmentPositions[name] }
}
