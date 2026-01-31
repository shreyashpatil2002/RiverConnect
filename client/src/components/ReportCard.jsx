import { MapPin, Clock, AlertCircle, CheckCircle } from 'lucide-react';

const statusConfig = {
  pending: {
    color: 'yellow',
    icon: Clock,
    label: 'Pending',
  },
  assigned: {
    color: 'blue',
    icon: AlertCircle,
    label: 'Assigned',
  },
  'in-progress': {
    color: 'purple',
    icon: Clock,
    label: 'In Progress',
  },
  completed: {
    color: 'green',
    icon: CheckCircle,
    label: 'Completed',
  },
  rejected: {
    color: 'red',
    icon: AlertCircle,
    label: 'Rejected',
  },
};

const severityColors = {
  low: 'green',
  moderate: 'yellow',
  high: 'orange',
  critical: 'red',
};

const ReportCard = ({ report, onClick, showImage = true }) => {
  const status = statusConfig[report.status] || statusConfig.pending;
  const StatusIcon = status.icon;
  const severityColor = severityColors[report.severity] || 'gray';

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer border border-slate-100"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-slate-900">{report.riverName}</h3>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium bg-${status.color}-100 text-${status.color}-700 flex items-center gap-1`}
            >
              <StatusIcon className="w-4 h-4" />
              {status.label}
            </span>
          </div>

          <p className="text-slate-600 mb-3 line-clamp-2">{report.description}</p>

          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {report.location?.lat?.toFixed(4)}, {report.location?.lng?.toFixed(4)}
            </span>
            <span className="capitalize">{report.pollutionType}</span>
            <span className={`px-2 py-0.5 rounded bg-${severityColor}-100 text-${severityColor}-700 capitalize`}>
              {report.severity}
            </span>
            <span>{new Date(report.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {showImage && report.images && report.images.length > 0 && (
          <img
            src={report.images[0].url}
            alt="Pollution"
            className="w-24 h-24 rounded-xl object-cover ml-4 flex-shrink-0"
          />
        )}
      </div>
    </div>
  );
};

export default ReportCard;
