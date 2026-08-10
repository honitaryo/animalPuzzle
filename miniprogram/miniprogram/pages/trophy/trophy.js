const app = getApp();

Page({
  data: {
    points: 0,
    trophies: [],
    redeemedIds: []
  },

  onLoad() {
    this.refreshData();
  },

  onShow() {
    this.refreshData();
  },

  refreshData() {
    const config = app.getTrophyConfig();
    const redeemedIds = app.getRedeemedTrophies();
    this.setData({
      points: app.getAvailablePoints(),
      trophies: config.map(t => ({
        ...t,
        redeemed: redeemedIds.includes(t.id)
      })),
      redeemedIds
    });
  },

  handleRedeem(e) {
    const id = Number(e.currentTarget.dataset.id);
    const trophy = this.data.trophies.find(t => t.id === id);
    if (!trophy || trophy.redeemed) return;

    if (this.data.points < trophy.cost) {
      wx.showToast({ title: '积分不足', icon: 'none' });
      return;
    }

    wx.showModal({
      title: '确认兑换',
      content: `消耗 ${trophy.cost} 积分兑换「${trophy.name}」？`,
      confirmColor: '#C4823E',
      success: (res) => {
        if (res.confirm) {
          const result = app.redeemTrophy(id);
          if (result.success) {
            app.playSfxWin();
            this.refreshData();
            wx.showToast({ title: '兑换成功', icon: 'success' });
          } else {
            app.playSfxError();
            wx.showToast({ title: result.error || '兑换失败', icon: 'none' });
          }
        }
      }
    });
  },

  goBack() {
    app.playSfxClick();
    wx.navigateBack();
  }
});
