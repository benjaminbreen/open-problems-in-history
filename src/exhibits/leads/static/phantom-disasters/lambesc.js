// The washes sketch the regions named by successive writers. Only the last
// stage has coordinates in its source (NOAA significant earthquake 455).
export const stages = [
  {
    tab: "The Alps", author: "Aventinus", extent: [3.2, 42.9, 16.5, 48.05],
    note: "Aventinus describes a rockfall in 1227 and gives the place as “in Salviorum gente.” The wash shows the Alpine region. The passage leaves the site uncertain.",
    areas: [[[5.5,44.18],[6.65,43.95],[7.55,44.18],[7.25,44.7],[7.45,45.35],[8.1,45.77],[9.35,46.04],[10.35,45.7],[11.65,45.72],[13.35,45.9],[14.55,46.07],[15.95,47.05],[15.62,47.71],[13.45,47.72],[12.4,47.77],[10.3,47.55],[8.88,47.3],[7.39,46.72],[6.38,46.22],[5.64,45.55],[5.4,44.86]]],
  },
  {
    tab: "Rhône valley", author: "Karl von Hoff", extent: [2.9, 43.05, 6.85, 46.5],
    note: "Von Hoff placed the disaster in the Rhône valley. The river gave later readers a much narrower stretch of country to search.",
    areas: [[[4.72,46.03],[5.03,45.87],[5.03,45.48],[4.98,45.21],[5.06,44.97],[4.99,44.63],[4.89,44.34],[4.96,44.02],[4.79,43.67],[4.6,43.42],[4.36,43.45],[4.52,43.77],[4.58,44.06],[4.59,44.32],[4.7,44.59],[4.75,44.91],[4.7,45.19],[4.68,45.49],[4.76,45.72]]],
  },
  {
    tab: "Pays d’Aix", author: "Alexis Perrey", extent: [4.52, 43.19, 6.14, 44.02],
    note: "Perrey placed it in the countryside around Aix-en-Provence. Robert Mallet later gave a death toll of 5,000, and John Milne repeated the location as Aix.",
    areas: [[[5.06,43.64],[5.14,43.73],[5.35,43.77],[5.6,43.69],[5.75,43.57],[5.69,43.43],[5.5,43.38],[5.32,43.4],[5.13,43.49]]],
  },
  {
    tab: "Lambesc", author: "NOAA catalogue", extent: [4.99, 43.41, 5.57, 43.78],
    note: "NOAA’s entry for 1227 assigns 43.6° N, 5.3° E and 5,000 deaths to Lambesc. The pin marks the catalogue coordinates. The original account supplies neither a town nor a death toll.",
    source: "https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/455",
  },
];

export const cataloguePlace = {
  id: "lambesc", name: "Lambesc", lon: 5.3, lat: 43.6, symbol: "primary",
  info: "NOAA catalogue entry 455 places the event at 43.6° N, 5.3° E.",
};
