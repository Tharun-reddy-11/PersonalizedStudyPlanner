package com.lumina.studyplanner.security;
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;
class JwtServiceTest {
 @Test void tokenRoundTripPreservesUserIdentity(){ JwtService service=new JwtService("a-development-key-with-at-least-thirty-two-characters",1); var claims=service.claims(service.token(42,"student@example.edu")); assertEquals(42L,claims.get("uid",Long.class)); assertEquals("student@example.edu",claims.getSubject()); }
}
