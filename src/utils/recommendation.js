export const getRecommendation = (weather) => {
  if (!weather) return null;

  const { temp, condition } = weather;

  // condition: 'Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm', 'Drizzle'

  if (temp >= 25 || condition === 'Rain' || condition === 'Drizzle') {
    return {
      title: '시트러스 & 아쿠아 (Citrus & Aqua)',
      description: '덥거나 습한 날씨에는 상쾌하고 가벼운 향이 잘 어울립니다. 청량감을 더해주는 시트러스나 바다를 연상시키는 아쿠아 계열을 추천합니다.',
      examples: [
        { name: '조말론 - 우드 세이지 앤 씨 솔트', brand: 'Jo Malone' },
        { name: '아쿠아 디 파르마 - 미르토 디 파나레아', brand: 'Acqua Di Parma' },
        { name: '돌체앤가바나 - 라이트 블루', brand: 'Dolce & Gabbana' }
      ]
    };
  } else if (temp <= 15 || condition === 'Snow') {
    return {
      title: '우디 & 머스크 (Woody & Musk)',
      description: '춥고 건조한 날씨에는 따뜻하고 무게감 있는 향이 매력적입니다. 포근함을 주는 우디나 관능적인 머스크 계열을 추천합니다.',
      examples: [
        { name: '바이레도 - 집시 워터', brand: 'Byredo' },
        { name: '딥티크 - 탐다오', brand: 'Diptyque' },
        { name: '르 라보 - 상탈 33', brand: 'Le Labo' }
      ]
    };
  } else {
    // Mild weather
    return {
      title: '플로럴 & 프루티 (Floral & Fruity)',
      description: '온화하고 기분 좋은 날씨에는 생기 넘치는 향이 잘 어울립니다. 은은한 꽃향기나 달콤한 과일 향을 추천합니다.',
      examples: [
        { name: '샤넬 - 샹스 오 땅드르', brand: 'Chanel' },
        { name: '디올 - 미스 디올 블루밍 부케', brand: 'Dior' },
        { name: '바이레도 - 블랑쉬', brand: 'Byredo' }
      ]
    };
  }
};
