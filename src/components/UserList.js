import React from "react";
import UserCard from "./UserCard";
import { Container, Row, Col } from "react-bootstrap";

const UserList = ({ users, selectedUser, setSelectedUser, darkMode }) => {
  return (
    <Container>
      {selectedUser ? (
        <UserCard
          user={selectedUser}
          isExpanded
          onBack={() => setSelectedUser(null)}
          darkMode={darkMode}
        />
      ) : (
        <Row xs={1} sm={2} md={3} className="g-4">
          {users.map((user) => (
            <Col key={user.id}>
              <UserCard
                user={user}
                onSelect={() => setSelectedUser(user)}
                darkMode={darkMode}
              />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default UserList;
