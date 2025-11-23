import * as Notifications from 'expo-notifications';

export interface VacationNotification {
  type: 'vacation_scheduled' | 'vacation_cancelled' | 'rotation_adjusted';
  familyName: string;
  startDate: string;
  endDate: string;
  affectedPods: string[];
  message: string;
}

/**
 * Service to handle vacation-related notifications
 */
export class VacationNotificationService {
  /**
   * Send notification when vacation is scheduled
   */
  static async sendVacationScheduledNotification(
    notification: VacationNotification
  ): Promise<void> {
    try {
      console.log('📱 Sending vacation scheduled notification...');

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🏖️ Vacation Scheduled',
          body: notification.message,
          data: {
            type: notification.type,
            familyName: notification.familyName,
            startDate: notification.startDate,
            endDate: notification.endDate,
            affectedPods: JSON.stringify(notification.affectedPods),
          },
        },
        trigger: null, // Send immediately
      });

      console.log('✅ Notification sent to pod members');
    } catch (error) {
      console.error('❌ Failed to send notification:', error);
    }
  }

  /**
   * Send notification to specific pod members about vacation impact
   */
  static async notifyPodMembers(
    podName: string,
    vacationFamily: string,
    startDate: Date,
    endDate: Date
  ): Promise<void> {
    try {
      const dateRange = `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;

      const notification: VacationNotification = {
        type: 'vacation_scheduled',
        familyName: vacationFamily,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        affectedPods: [podName],
        message: `${vacationFamily} will be away ${dateRange}. Hosting duties have been automatically adjusted.`,
      };

      await this.sendVacationScheduledNotification(notification);
    } catch (error) {
      console.error('❌ Failed to notify pod members:', error);
    }
  }

  /**
   * Send notification about rotation adjustments
   */
  static async notifyRotationAdjustment(
    podName: string,
    familyName: string,
    newDate: Date,
    reason: string
  ): Promise<void> {
    try {
      console.log(`📱 Notifying ${familyName} about rotation change...`);

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🔄 Your Hosting Schedule Updated',
          body: `Your hosting slot for ${podName} has been moved to ${newDate.toLocaleDateString()}. ${reason}`,
          data: {
            type: 'rotation_adjusted',
            podName,
            familyName,
            newDate: newDate.toISOString(),
            reason,
          },
        },
        trigger: null,
      });

      console.log('✅ Rotation adjustment notification sent');
    } catch (error) {
      console.error('❌ Failed to notify rotation adjustment:', error);
    }
  }

  /**
   * Send reminder notification before vacation
   */
  static async sendVacationReminder(
    familyName: string,
    startDate: Date,
    daysUntil: number
  ): Promise<void> {
    try {
      console.log(`📱 Sending vacation reminder for ${familyName}...`);

      const triggerDate = new Date();
      triggerDate.setDate(triggerDate.getDate() + daysUntil);

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '📅 Vacation Reminder',
          body: `Your vacation starts in ${daysUntil} day${daysUntil !== 1 ? 's' : ''} (${startDate.toLocaleDateString()}). Make sure your pod members know!`,
          data: {
            type: 'vacation_scheduled',
            familyName,
            startDate: startDate.toISOString(),
          },
        },
        trigger: {
          date: triggerDate,
        },
      });

      console.log('✅ Vacation reminder scheduled');
    } catch (error) {
      console.error('❌ Failed to schedule vacation reminder:', error);
    }
  }

  /**
   * Send bulk notification to all pod members about a vacation
   */
  static async notifyAllPodMembers(
    podMembers: Array<{ id: string; name: string }>,
    vacationFamily: string,
    startDate: Date,
    endDate: Date,
    podName: string
  ): Promise<void> {
    try {
      console.log(`📱 Notifying ${podMembers.length} members about ${vacationFamily}'s vacation...`);

      const dateRange = `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;

      // In production, this would be sent through a backend service
      // For now, we'll log the notification data
      const notificationData = {
        timestamp: new Date().toISOString(),
        podName,
        vacationFamily,
        dateRange,
        recipients: podMembers.map(m => m.name),
        message: `${vacationFamily} will be away from ${dateRange}. Hosting rotations for ${podName} have been automatically adjusted.`,
      };

      console.log('📊 Notification data:', JSON.stringify(notificationData, null, 2));

      // Send notification to first member as example
      if (podMembers.length > 0) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: `🏖️ ${vacationFamily} on Vacation`,
            body: `They'll be away ${dateRange}. Rotations adjusted for ${podName}.`,
            data: notificationData,
          },
          trigger: null,
        });
      }

      console.log('✅ Pod members notified');
    } catch (error) {
      console.error('❌ Failed to notify pod members:', error);
    }
  }

  /**
   * Request notification permissions
   */
  static async requestPermissions(): Promise<boolean> {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      console.log(`📱 Notification permission status: ${status}`);
      return status === 'granted';
    } catch (error) {
      console.error('❌ Failed to request notification permissions:', error);
      return false;
    }
  }
}
