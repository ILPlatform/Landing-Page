import React, { useEffect, useMemo, useState } from "react";
import { Button, Col, Container, Row } from "reactstrap";
import useData from "../data";
import teamMembers from "../data/team.json";
import { Link } from "react-router-dom";
import ImageWebp from "./ImageWebp";
import { getApi } from "../api";

// Directors and staff stay in team.json (roles 0-8). Teachers come from the
// Curriculum app: those who taught in the last 12 months and accepted that their
// photo is shown, once their photo's background has been removed. If it can't be
// reached, or no photo is ready yet, the teachers in team.json are shown.
const staff = teamMembers.filter((member) => member.role >= 0 && member.role < 9);
const fallbackTeachers = teamMembers.filter((member) => member.role >= 9);
const TEACHER_ROLE = 9;

const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);

const localImage = (member, ext) =>
  require(`assets/img/members/${member.name.replaceAll(" ", "")}.${ext}`).default;

const imageStyle = {
  backgroundImage:
    "url(" + require(`assets/img/members/BackgroundLeaves.jpeg`).default + ")",
  backgroundSize: "cover",
  borderRadius: "16px",
  aspectRatio: "1 / 1",
  objectFit: "cover",
  objectPosition: "top",
};

const MemberImage = ({ member }) =>
  member.image_url ? (
    <img
      src={member.image_url}
      alt={member.name}
      className="m-0 w-100"
      style={imageStyle}
      loading="lazy"
    />
  ) : (
    <ImageWebp
      srcWebp={localImage(member, "webp")}
      src={localImage(member, "png")}
      alt={member.name}
      className="m-0 w-100"
      style={imageStyle}
    />
  );

function TeamMembers({ limit = Infinity, sectionClassName = "section-light" }) {
  const data = useData()?.information?.team;
  const [teachers, setTeachers] = useState(null);

  useEffect(() => {
    let active = true;
    getApi("teachers")
      .then((list) => {
        if (!active) return;
        const staffFirstNames = staff.map((m) => m.name.split(" ")[0].toLowerCase());
        const ready = list
          .filter((t) => t.first_name && t.image_url && t.background_removed)
          .filter((t) => !staffFirstNames.includes(t.first_name.toLowerCase()))
          .map((t) => ({ id: t.id, name: t.first_name, image_url: t.image_url, role: TEACHER_ROLE }));
        // Until the first photos have their background removed, keep the current list.
        setTeachers(ready.length ? ready : fallbackTeachers);
      })
      .catch(() => active && setTeachers(fallbackTeachers));
    return () => {
      active = false;
    };
  }, []);

  // Shuffled once per list so re-renders don't reorder the photos.
  const members = useMemo(
    () => [...[...staff].sort((a, b) => a.role - b.role), ...shuffle(teachers || [])],
    [teachers],
  );
  const shown = members.slice(0, limit);
  const showAll = limit === Infinity;

  return (
    <>
      <div className={`section ${sectionClassName} text-center`}>
        <Container>
          <Row className="align-items-center">
            <Col lg={2} />
            <Col className="mx-auto" lg={8}>
              <h2 className="mb-4 h3">
                <b>{data?.title}</b>
              </h2>
              <p className={"h5"}>{data?.content}</p>
            </Col>
            <Col lg={2} />
          </Row>
          <br />
          <Row className="align-items-center">
            <Col lg={2} />
            <Col lg={8}>
              <Row>
                {shown.map((member) => (
                  <Col
                    className="mx-auto my-1 mb-4"
                    lg={3}
                    md={3}
                    sm={4}
                    xs={6}
                    key={member.id || member.name}
                  >
                    {member.link ? (
                      <a href={member.link} target="_blank" rel="noreferrer">
                        <MemberImage member={member} />
                      </a>
                    ) : (
                      <MemberImage member={member} />
                    )}
                    <div>
                      <p className="text-center mb-0 mt-2">
                        {member.link ? member.name : member.name.split(" ")[0]}
                      </p>
                      <small>{data?.roles[member.role]}</small>
                    </div>
                  </Col>
                ))}
              </Row>
              {showAll ? (
                <a href="mailto:info@ilplatform.be">
                  <Button
                    outline
                    className="btn-round btn-large"
                    style={{ width: "200px" }}
                  >
                    {data?.join}
                  </Button>
                </a>
              ) : (
                <Link
                  to="/about/"
                  className="margin-auto justify-content-center"
                >
                  <Button
                    outline
                    className="btn-round btn-large"
                    style={{ width: "240px" }}
                  >
                    {data?.about}
                  </Button>
                </Link>
              )}
            </Col>

            <Col lg={2} />
          </Row>
        </Container>
      </div>
    </>
  );
}

export default TeamMembers;
