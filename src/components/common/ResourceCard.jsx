import { CheckCircle2, ExternalLink, AlertCircle, Pencil, Trash2, PlaySquare, ListVideo, BookOpen } from 'lucide-react';

export function ResourceCard({ resource, onEdit, onDelete, compact = false }) {
  const isVerified = resource.verificationStatus === 'verified';
  const isTamil = resource.language === 'Tamil';

  const TypeIcon =
    resource.type === 'Playlist'
      ? ListVideo
      : resource.type === 'Article'
      ? BookOpen
      : PlaySquare;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all flex flex-col justify-between gap-3">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${
                isTamil
                  ? 'bg-purple-50 text-purple-700 border border-purple-200'
                  : 'bg-blue-50 text-blue-700 border border-blue-200'
              }`}
            >
              {resource.language}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
              <TypeIcon className="w-3 h-3" />
              {resource.type}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
              {resource.level}
            </span>
          </div>

          <span
            title={
              isVerified
                ? 'Verified resource link'
                : 'Added by user/admin — please verify link before sharing'
            }
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${
              isVerified
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            {isVerified ? (
              <>
                <CheckCircle2 className="w-3 h-3" /> Verified
              </>
            ) : (
              <>
                <AlertCircle className="w-3 h-3" /> Needs Verification
              </>
            )}
          </span>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 text-sm leading-snug">{resource.title}</h4>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">{resource.channelName}</p>
        </div>

        {!compact && resource.description && (
          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
            {resource.description}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 gap-2">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900"
        >
          Open Resource <ExternalLink className="w-3.5 h-3.5" />
        </a>

        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(resource)}
                className="p-1.5 text-slate-400 hover:text-blue-700 rounded-lg hover:bg-slate-100"
                title="Edit resource"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(resource.id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                title="Remove resource"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
