import { Bookmark } from "lucide-react";

function Card({ job }) {
  return (
    <div className="card">
      <div className="top">
        <img src={job.brandLogo} alt={job.company} />

        <button>
          Save <Bookmark size={12} />
        </button>
      </div>

      <div className="center">
        <h3>
          {job.company} <span>{job.datePosted}</span>
        </h3>

        <h2>{job.post}</h2>
        <p>{job.location}</p>

        <div className="tag">
          <h4>{job.tag1}</h4>
          <h4>{job.tag2}</h4>
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3>${job.pay}/hr</h3>
          <p>{job.location}</p>
        </div>

        <button>Apply Now</button>
      </div>
    </div>
  );
}

export default Card;