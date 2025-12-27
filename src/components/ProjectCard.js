import { Col } from "react-bootstrap";

export const ProjectCard = ({ title, description, imgUrl, github,live }) => {
  return (
    <Col sm={6} md={4}>
      <div className="proj-imgbx">

        {/* Clickable image */}
        {github ? (
          <a
            href={live || github }
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={imgUrl} alt={title} />
          </a>
        ) : (
          <img src={imgUrl} alt={title} />
        )}

        <div className="proj-txtx">
          <h4>{title}</h4>
          <span>{description}</span>

          {/* GitHub button */}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light mt-2"
            >
              View on GitHub
            </a>
          )}
          {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Live Demo
              </a>
            )}
        </div>

      </div>
    </Col>
  );
};
