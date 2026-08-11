package com.vivek.library.service;

import com.vivek.library.entity.RefreshToken;
import com.vivek.library.entity.User;
import com.vivek.library.exception.InvalidRefreshTokenException;
import com.vivek.library.repository.RefreshTokenRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Optional;
import java.util.UUID;

import static org.springframework.data.jpa.domain.AbstractAuditable_.createdDate;

@Service
public class RefreshTokenService {


    private final RefreshTokenRepository refreshTokenRepository;

    public RefreshTokenService(RefreshTokenRepository refreshTokenRepository) {
        this.refreshTokenRepository = refreshTokenRepository;
    }

    public RefreshToken createRefreshToken(User user){
        String token = UUID.randomUUID().toString();

        Instant created = Instant.now();

        Instant expiryDate = created.plus(1, ChronoUnit.MINUTES);

        RefreshToken refreshToken = new RefreshToken(token,expiryDate,created,user);

        return refreshTokenRepository.save(refreshToken);
    }

    public Optional<RefreshToken> findByToken(String token) {
        return refreshTokenRepository.findByToken(token);
    }
    public RefreshToken verifyExpiration(RefreshToken refreshToken) {

        if (refreshToken.getExpiryDate().isBefore(Instant.now())) {

            refreshTokenRepository.delete(refreshToken);

            throw new InvalidRefreshTokenException("Refresh token has expired");
        }

        return refreshToken;
    }
}
