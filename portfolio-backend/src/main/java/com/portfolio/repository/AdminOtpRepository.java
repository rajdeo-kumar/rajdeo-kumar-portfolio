package com.portfolio.repository;

import com.portfolio.entity.AdminOtp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.Optional;

@Repository
public interface AdminOtpRepository extends JpaRepository<AdminOtp, Long> {
    Optional<AdminOtp> findTopByMobileNoAndIsUsedFalseOrderByCreatedAtDesc(String mobileNo);

    @Modifying
    @Transactional
    @Query("UPDATE AdminOtp o SET o.isUsed = true WHERE o.mobileNo = :mobileNo")
    void markAllUsedForMobile(String mobileNo);
}