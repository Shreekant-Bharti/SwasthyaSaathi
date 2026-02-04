export type HealthDemoResponse = {
  title: string;
  risk: "Low" | "Medium" | "High";
  advice: string;
};

export function isEmergencyCommand(text: string) {
  const t = text.toLowerCase();
  return (
    t.includes("help") ||
    t.includes("unsafe") ||
    t.includes("danger") ||
    t.includes("emergency") ||
    t.includes("sos")
  );
}

export function getHealthDemoResponse(text: string): HealthDemoResponse {
  const t = text.toLowerCase();

  if (t.includes("chest") && (t.includes("pain") || t.includes("pressure"))) {
    return {
      title: "Chest discomfort noted",
      risk: "High",
      advice:
        "If chest pain is severe, persistent, or with shortness of breath/sweating, seek urgent medical care. Avoid exertion and consider calling local emergency services.",
    };
  }

  if (t.includes("breath") || t.includes("breathing") || t.includes("shortness")) {
    return {
      title: "Breathing difficulty mentioned",
      risk: "High",
      advice:
        "Sit upright, loosen tight clothing, and get fresh air. If breathing difficulty is significant or worsening, seek urgent medical care.",
    };
  }

  if (t.includes("fever") || t.includes("temperature") || t.includes("high temp")) {
    return {
      title: "Fever support (demo)",
      risk: "Medium",
      advice:
        "Rest, sip fluids, and monitor temperature. If fever is very high, lasts >2–3 days, or you feel very unwell, consult a clinician.",
    };
  }

  if (t.includes("cough")) {
    return {
      title: "Cough support (demo)",
      risk: "Low",
      advice:
        "Stay hydrated and consider warm fluids. If cough persists >1–2 weeks, is worsening, or with high fever/breathing difficulty, seek medical advice.",
    };
  }

  if (t.includes("headache") || t.includes("migraine")) {
    return {
      title: "Headache support (demo)",
      risk: "Low",
      advice:
        "Hydrate, rest in a dim room, and avoid screen strain. Seek care if it’s sudden/severe, after injury, or with confusion/weakness.",
    };
  }

  return {
    title: "General guidance (demo)",
    risk: "Low",
    advice:
      "Share a bit more detail (e.g., fever, cough, headache) for a more specific demo response. If symptoms are severe or worsening, seek medical advice.",
  };
}
