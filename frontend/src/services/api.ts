import {
  Parcel,
  Building,
  Floor,
  PropertyUnit,
  PropertyGeometry,
  Evidence,
  ValidationSummary,
  ConfidenceScore,
  ReviewCase,
  IssueReport,
  Infrastructure,
  StructureCandidate,
  SearchResponse,
  AuditEvent,
} from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '';

/* =====================================================
   ACTIVE PORTAL TOKEN
===================================================== */

function getActiveToken(): string | null {
  const portal = localStorage.getItem('geovista_active_portal');

  if (portal === 'public') {
    return localStorage.getItem('geovista_public_token');
  }

  if (portal === 'officer') {
    return localStorage.getItem('geovista_officer_token');
  }

  return null;
}

/* =====================================================
   API REQUEST
===================================================== */

async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getActiveToken();

  const headers = new Headers(options.headers);

  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has('Content-Type')
  ) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });
}

/* =====================================================
   RESPONSE HANDLER
===================================================== */

async function handleResponse<T>(
  response: Response
): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text();

    let detail = errorText;

    try {
      const json = JSON.parse(errorText);
      detail = json.detail || errorText;
    } catch {
      // Keep original response text
    }

    throw new Error(
      detail || `HTTP error ${response.status}`
    );
  }

  return response.json();
}

/* =====================================================
   HEALTH
===================================================== */

const getHealth = () =>
  apiRequest('/health').then(
    (response) =>
      handleResponse<{
        status: string;
        project: string;
      }>(response)
  );

/* =====================================================
   SEARCH
===================================================== */

const search = (
  query: string
): Promise<SearchResponse> =>
  apiRequest(
    `/api/search?q=${encodeURIComponent(query)}`
  ).then((response) =>
    handleResponse<SearchResponse>(response)
  );

/* =====================================================
   PARCELS
===================================================== */

const getParcels = (
  areaType?: 'URBAN' | 'RURAL'
): Promise<Parcel[]> => {
  const endpoint = areaType
    ? `/api/parcels?area_type=${areaType}`
    : '/api/parcels';

  return apiRequest(endpoint).then((response) =>
    handleResponse<Parcel[]>(response)
  );
};

const getParcel = (
  id: string
): Promise<Parcel> =>
  apiRequest(`/api/parcels/${id}`).then((response) =>
    handleResponse<Parcel>(response)
  );

const getParcelBuildings = (
  parcelId: string
): Promise<Building[]> =>
  apiRequest(
    `/api/parcels/${parcelId}/buildings`
  ).then((response) =>
    handleResponse<Building[]>(response)
  );

const getParcelInfrastructures = (
  parcelId: string
): Promise<Infrastructure[]> =>
  apiRequest(
    `/api/parcels/${parcelId}/infrastructures`
  ).then((response) =>
    handleResponse<Infrastructure[]>(response)
  );

const getParcelCandidates = (
  parcelId: string
): Promise<StructureCandidate[]> =>
  apiRequest(
    `/api/parcels/${parcelId}/candidates`
  ).then((response) =>
    handleResponse<StructureCandidate[]>(response)
  );

const getParcelEvidence = (
  parcelId: string
): Promise<Evidence[]> =>
  apiRequest(
    `/api/parcels/${parcelId}/evidence`
  ).then((response) =>
    handleResponse<Evidence[]>(response)
  );

/* =====================================================
   BUILDINGS
===================================================== */

const getBuildings = (): Promise<Building[]> =>
  apiRequest('/api/buildings').then((response) =>
    handleResponse<Building[]>(response)
  );

const getBuilding = (
  id: string
): Promise<Building> =>
  apiRequest(`/api/buildings/${id}`).then((response) =>
    handleResponse<Building>(response)
  );

const getBuildingFloors = (
  id: string
): Promise<Floor[]> =>
  apiRequest(
    `/api/buildings/${id}/floors`
  ).then((response) =>
    handleResponse<Floor[]>(response)
  );

const getBuildingProperties = (
  id: string
): Promise<PropertyUnit[]> =>
  apiRequest(
    `/api/buildings/${id}/properties`
  ).then((response) =>
    handleResponse<PropertyUnit[]>(response)
  );

/* =====================================================
   PROPERTIES
===================================================== */

const getProperties = (): Promise<PropertyUnit[]> =>
  apiRequest('/api/properties').then((response) =>
    handleResponse<PropertyUnit[]>(response)
  );

const getProperty = (
  id: string
): Promise<PropertyUnit> =>
  apiRequest(`/api/properties/${id}`).then((response) =>
    handleResponse<PropertyUnit>(response)
  );

const getPropertyGeometry = (
  id: string
): Promise<PropertyGeometry> =>
  apiRequest(
    `/api/properties/${id}/geometry`
  ).then((response) =>
    handleResponse<PropertyGeometry>(response)
  );

const getPropertyEvidence = (
  id: string
): Promise<Evidence[]> =>
  apiRequest(
    `/api/properties/${id}/evidence`
  ).then((response) =>
    handleResponse<Evidence[]>(response)
  );

const getPropertyConfidence = (
  id: string
): Promise<ConfidenceScore> =>
  apiRequest(
    `/api/properties/${id}/confidence`
  ).then((response) =>
    handleResponse<ConfidenceScore>(response)
  );

const getPropertyValidation = (
  id: string
): Promise<ValidationSummary> =>
  apiRequest(
    `/api/properties/${id}/validation`
  ).then((response) =>
    handleResponse<ValidationSummary>(response)
  );

const validateProperty = (
  id: string
): Promise<ValidationSummary> =>
  apiRequest(
    `/api/properties/${id}/validate`,
    {
      method: 'POST',
    }
  ).then((response) =>
    handleResponse<ValidationSummary>(response)
  );

/* =====================================================
   INFRASTRUCTURES
===================================================== */

const getUnderground = (): Promise<Infrastructure[]> =>
  apiRequest(
    '/api/infrastructures/underground'
  ).then((response) =>
    handleResponse<Infrastructure[]>(response)
  );

const getElevated = (): Promise<Infrastructure[]> =>
  apiRequest(
    '/api/infrastructures/elevated'
  ).then((response) =>
    handleResponse<Infrastructure[]>(response)
  );

/* =====================================================
   REVIEWS
===================================================== */

const getReviews = (): Promise<ReviewCase[]> =>
  apiRequest('/api/reviews').then((response) =>
    handleResponse<ReviewCase[]>(response)
  );

const getReview = (
  id: string
): Promise<ReviewCase> =>
  apiRequest(`/api/reviews/${id}`).then((response) =>
    handleResponse<ReviewCase>(response)
  );

const approveReview = (
  id: string,
  reason: string
): Promise<ReviewCase> =>
  apiRequest(
    `/api/reviews/${id}/approve`,
    {
      method: 'POST',
      body: JSON.stringify({ reason }),
    }
  ).then((response) =>
    handleResponse<ReviewCase>(response)
  );

const rejectReview = (
  id: string,
  reason: string
): Promise<ReviewCase> =>
  apiRequest(
    `/api/reviews/${id}/reject`,
    {
      method: 'POST',
      body: JSON.stringify({ reason }),
    }
  ).then((response) =>
    handleResponse<ReviewCase>(response)
  );

const correctProperty = (
  id: string,
  data: {
    z_min_m?: number;
    z_max_m?: number;
    footprint_2d?: number[][];
    reason: string;
  }
): Promise<PropertyUnit> =>
  apiRequest(
    `/api/reviews/${id}/correct`,
    {
      method: 'POST',
      body: JSON.stringify(data),
    }
  ).then((response) =>
    handleResponse<PropertyUnit>(response)
  );

/* =====================================================
   REPORTS
===================================================== */

const getReports = (): Promise<IssueReport[]> =>
  apiRequest('/api/reports').then((response) =>
    handleResponse<IssueReport[]>(response)
  );

const submitReport = (
  data: {
    property_id: string;
    title: string;
    description: string;
    contact_email: string;
    category?: string;
  }
): Promise<IssueReport> =>
  apiRequest('/api/reports', {
    method: 'POST',
    body: JSON.stringify(data),
  }).then((response) =>
    handleResponse<IssueReport>(response)
  );

/* =====================================================
   LIDAR & AI
===================================================== */

const analyzeLidar = (
  propertyId: string
) =>
  apiRequest(
    '/api/lidar/analyze',
    {
      method: 'POST',
      body: JSON.stringify({
        property_id: propertyId,
      }),
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

const runBuildingExtraction = (
  parcelId: string
) =>
  apiRequest(
    '/api/ai/building-extraction',
    {
      method: 'POST',
      body: JSON.stringify({
        parcel_id: parcelId,
      }),
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

const runFloorSegmentation = (
  buildingId: string
) =>
  apiRequest(
    '/api/ai/floor-segmentation',
    {
      method: 'POST',
      body: JSON.stringify({
        building_id: buildingId,
      }),
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

/* =====================================================
   SIMULATIONS
===================================================== */

const resetSimulation = () =>
  apiRequest(
    '/api/simulation/reset',
    {
      method: 'POST',
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

const triggerSpatialError = () =>
  apiRequest(
    '/api/simulation/spatial-error',
    {
      method: 'POST',
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

const triggerMissingEvidence = () =>
  apiRequest(
    '/api/simulation/missing-evidence',
    {
      method: 'POST',
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

const triggerMultiSourceConflict = () =>
  apiRequest(
    '/api/simulation/multi-source-conflict',
    {
      method: 'POST',
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

const getRuralCandidates = () =>
  apiRequest(
    '/api/simulation/rural-structure',
    {
      method: 'POST',
    }
  ).then((response) =>
    handleResponse<any>(response)
  );

/* =====================================================
   AUDIT
===================================================== */

const getAuditLog = (): Promise<AuditEvent[]> =>
  apiRequest('/api/audit').then((response) =>
    handleResponse<AuditEvent[]>(response)
  );

const getRevisions = (): Promise<any[]> =>
  apiRequest('/api/audit/revisions').then((response) =>
    handleResponse<any[]>(response)
  );

/* =====================================================
   API OBJECT
===================================================== */

export const api = {
  getHealth,

  search,

  getParcels,
  getParcel,
  getParcelBuildings,
  getParcelInfrastructures,
  getParcelCandidates,
  getParcelEvidence,

  getBuildings,
  getBuilding,
  getBuildingFloors,
  getBuildingProperties,

  getProperties,
  getProperty,
  getPropertyGeometry,
  getPropertyEvidence,
  getPropertyConfidence,
  getPropertyValidation,
  validateProperty,

  getUnderground,
  getElevated,

  getReviews,
  getReview,
  approveReview,
  rejectReview,
  correctProperty,

  getReports,
  submitReport,

  analyzeLidar,
  runBuildingExtraction,
  runFloorSegmentation,

  resetSimulation,
  triggerSpatialError,
  triggerMissingEvidence,
  triggerMultiSourceConflict,
  getRuralCandidates,

  getAuditLog,
  getRevisions,
};

export default api;