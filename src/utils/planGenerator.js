import { positions } from '../data/positions';
import {
  foreplayActivities,
  games,
  atmosphereSettings,
  finishOptions,
  postActivities
} from '../data/activities';

const musicPlaylists = {
  romantic: ["Slow jams", "R&B classics", "Jazz standards", "Acoustic love songs"],
  energetic: ["Upbeat pop", "Electronic dance", "Rock anthems", "High-energy hits"],
  relaxing: ["Ambient soundscapes", "Nature sounds", "Lo-fi beats", "Meditation music"],
  passionate: ["Sensual R&B", "Soul classics", "Sultry jazz", "Latin rhythms"],
  calm: ["Soft piano", "Classical", "Chillout", "Spa music"]
};

export const generateIntimacyPlan = (responses) => {
  const {
    feeling,
    mood,
    desireLevel,
    libidoLevel,
    drinks,
    environment,
    setting
  } = responses;

  const plan = {};

  plan.atmosphereMood = determineMood(feeling, mood);
  const atmosphere = atmosphereSettings.find(a => a.mood === plan.atmosphereMood) || atmosphereSettings[0];

  plan.preforeplay = {
    atmosphere: {
      lighting: atmosphere.lighting,
      scents: atmosphere.scents,
      music: atmosphere.music
    },
    playlist: selectPlaylist(plan.atmosphereMood, mood)
  };

  plan.foreplay = selectForeplayActivities(desireLevel, libidoLevel, mood);

  plan.games = selectGames(desireLevel, environment);

  plan.dominant = determineDominant(feeling, mood, desireLevel);

  const intensityLevel = calculateIntensity(desireLevel, libidoLevel, drinks);
  const intimacyLevel = calculateIntimacyPreference(feeling, mood);

  plan.startingPosition = selectPosition(intensityLevel, intimacyLevel, 'start');
  plan.finishingPosition = selectPosition(intensityLevel, intimacyLevel, 'finish');

  plan.additionalPositions = selectAdditionalPositions(intensityLevel, intimacyLevel);

  plan.finishOptions = selectFinishOptions(desireLevel, libidoLevel);

  plan.postIntimacy = selectPostActivities(feeling, mood);

  return plan;
};

function determineMood(feeling, mood) {
  const romanticFeelings = ['Happy', 'Excited', 'Content'];
  const energeticMoods = ['Energetic', 'Playful'];
  const relaxingFeelings = ['Tired', 'Calm'];
  const passionateMoods = ['Excited', 'Energetic'];

  if (romanticFeelings.includes(feeling) && mood === 'Calm') return 'romantic';
  if (energeticMoods.includes(mood)) return 'energetic';
  if (relaxingFeelings.includes(feeling) || relaxingFeelings.includes(mood)) return 'relaxing';
  if (passionateMoods.includes(mood) || feeling === 'Excited') return 'passionate';

  return 'romantic';
}

function selectPlaylist(atmosphereMood, mood) {
  const playlistKey = atmosphereMood || 'romantic';
  return musicPlaylists[playlistKey] || musicPlaylists.romantic;
}

function selectForeplayActivities(desireLevel, libidoLevel, mood) {
  const avgLevel = (parseInt(desireLevel) + parseInt(libidoLevel)) / 2;
  const numActivities = Math.ceil(avgLevel / 2);

  const shuffled = [...foreplayActivities].sort(() => Math.random() - 0.5);

  if (mood === 'Energetic') {
    return shuffled.slice(0, Math.min(numActivities + 2, foreplayActivities.length));
  } else if (mood === 'Calm') {
    return shuffled.slice(0, Math.max(2, numActivities - 1));
  }

  return shuffled.slice(0, numActivities);
}

function selectGames(desireLevel, environment) {
  if (parseInt(desireLevel) >= 7 && environment !== 'Busy') {
    return [games[0], games[3]];
  } else if (parseInt(desireLevel) >= 5) {
    return [games[0]];
  }
  return [];
}

function determineDominant(feeling, mood, desireLevel) {
  if (mood === 'Energetic' || feeling === 'Excited') {
    return parseInt(desireLevel) >= 7 ? 'Him' : 'Her';
  } else if (feeling === 'Tired') {
    return 'Her';
  }
  return 'Take turns';
}

function calculateIntensity(desireLevel, libidoLevel, drinks) {
  const avgLevel = (parseInt(desireLevel) + parseInt(libidoLevel)) / 2;
  const drinkCount = parseInt(drinks) || 0;

  let intensity = avgLevel;
  if (drinkCount >= 3) intensity += 1;
  else if (drinkCount >= 5) intensity += 2;

  if (intensity >= 9) return 'very high';
  if (intensity >= 7) return 'high';
  if (intensity >= 4) return 'medium';
  return 'low';
}

function calculateIntimacyPreference(feeling, mood) {
  const highIntimacyFeelings = ['Happy', 'Content', 'Calm'];
  const highIntimacyMoods = ['Calm', 'Romantic'];

  if (highIntimacyFeelings.includes(feeling) || highIntimacyMoods.includes(mood)) {
    return 'high';
  }
  return 'medium';
}

function selectPosition(intensityLevel, intimacyLevel, type) {
  let filtered = positions.filter(p => {
    const intensityMatch = p.intensity === intensityLevel ||
                          (intensityLevel === 'very high' && p.intensity === 'high');
    const intimacyMatch = p.intimacy === intimacyLevel;

    return intensityMatch || intimacyMatch;
  });

  if (filtered.length === 0) {
    filtered = positions;
  }

  if (type === 'start' && intimacyLevel === 'high') {
    const intimate = filtered.filter(p => p.intimacy === 'high');
    if (intimate.length > 0) filtered = intimate;
  }

  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
}

function selectAdditionalPositions(intensityLevel, intimacyLevel) {
  let filtered = positions.filter(p => {
    return p.intensity === intensityLevel || p.intimacy === intimacyLevel;
  });

  if (filtered.length === 0) {
    filtered = positions;
  }

  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5);
}

function selectFinishOptions(desireLevel, libidoLevel) {
  const avgLevel = (parseInt(desireLevel) + parseInt(libidoLevel)) / 2;

  if (avgLevel >= 8) {
    return [finishOptions[0], finishOptions[4], finishOptions[2]];
  } else if (avgLevel >= 6) {
    return [finishOptions[1], finishOptions[4]];
  } else {
    return [finishOptions[5]];
  }
}

function selectPostActivities(feeling, mood) {
  const selected = [postActivities[0]];

  if (feeling === 'Happy' || mood === 'Calm') {
    selected.push(postActivities[1]);
  }

  if (mood === 'Energetic' || feeling === 'Excited') {
    selected.push(postActivities[3]);
  } else {
    selected.push(postActivities[2]);
  }

  return selected;
}
