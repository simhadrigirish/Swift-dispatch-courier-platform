package com.swiftdispatch.notification;
import java.util.List;import org.springframework.data.jpa.repository.JpaRepository;
public interface NotificationRepository extends JpaRepository<NotificationRecord,Long>{List<NotificationRecord> findByRecipientEmailIgnoreCaseOrderByCreatedAtDesc(String email);}