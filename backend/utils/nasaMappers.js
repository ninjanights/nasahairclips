const asArray = (value) => (Array.isArray(value) ? value : []);

const mapInstruments = (instruments = []) =>
  asArray(instruments)
    .map((instrument) => ({
      displayName: instrument?.displayName,
    }))
    .filter((instrument) => instrument.displayName);

const mapLinkedEvents = (linkedEvents = []) =>
  asArray(linkedEvents)
    .map((event) => ({
      activityID: event?.activityID,
    }))
    .filter((event) => event.activityID);

const mapCmeAnalyses = (analyses = []) =>
  asArray(analyses)
    .slice(0, 1)
    .map((analysis) => ({
      speed: analysis?.speed,
      halfAngle: analysis?.halfAngle,
      latitude: analysis?.latitude,
      longitude: analysis?.longitude,
      type: analysis?.type,
      isMostAccurate: analysis?.isMostAccurate,
      levelOfData: analysis?.levelOfData,
      note: analysis?.note,
    }));

const mapKpIndex = (kpIndex = []) =>
  asArray(kpIndex).map((item) => ({
    kpIndex: item?.kpIndex,
    source: item?.source,
  }));

export const mapApod = (item = {}) => ({
  copyright: item.copyright,
  date: item.date,
  explanation: item.explanation,
  hdurl: item.hdurl,
  media_type: item.media_type,
  thumbnail_url: item.thumbnail_url,
  title: item.title,
  url: item.url,
});

export const mapApodPayload = (data) =>
  Array.isArray(data) ? data.map(mapApod) : mapApod(data);

export const mapDonkiPayload = (endpoint, data) => {
  if (!Array.isArray(data)) return [];

  const mappers = {
    CME: (item) => ({
      activityID: item.activityID,
      activeRegionNum: item.activeRegionNum,
      cmeAnalyses: mapCmeAnalyses(item.cmeAnalyses),
      instruments: mapInstruments(item.instruments),
      linkedEvents: mapLinkedEvents(item.linkedEvents),
      note: item.note,
      sourceLocation: item.sourceLocation,
      startTime: item.startTime,
    }),
    FLR: (item) => ({
      activeRegionNum: item.activeRegionNum,
      beginTime: item.beginTime,
      classType: item.classType,
      endTime: item.endTime,
      flrID: item.flrID,
      peakTime: item.peakTime,
      sourceLocation: item.sourceLocation,
    }),
    GST: (item) => ({
      allKpIndex: mapKpIndex(item.allKpIndex),
      gstID: item.gstID,
      startTime: item.startTime,
    }),
    SEP: (item) => ({
      eventTime: item.eventTime,
      instruments: mapInstruments(item.instruments),
      location: item.location,
      maxFlux: item.maxFlux,
      maxFluxTime: item.maxFluxTime,
      sepID: item.sepID,
    }),
    IPS: (item) => ({
      activityID: item.activityID,
      eventTime: item.eventTime,
      instruments: mapInstruments(item.instruments),
      location: item.location,
    }),
  };

  const mapper = mappers[endpoint];
  return mapper ? data.map(mapper) : data;
};
