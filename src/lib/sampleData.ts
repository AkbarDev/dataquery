import { Dataset, FunctionItem, ConnectorItem, MLAlgorithmInfo } from "./types";

export const SAMPLE_DATASET: Dataset = {
  id: "ds_sales_sample",
  name: "Global E-Commerce Sales & Margin 2026",
  fileName: "sales_q3_global.csv",
  fileSize: 1420500,
  uploadedAt: "2026-10-27T12:00:00Z",
  rowCount: 120,
  duplicatesCount: 0,
  qualityScore: 98,
  columns: [
    { name: "order_id", type: "string", nullCount: 0, distinctCount: 120 },
    { name: "order_date", type: "date", nullCount: 0, distinctCount: 90 },
    { name: "region", type: "string", nullCount: 0, distinctCount: 4 },
    { name: "category", type: "string", nullCount: 0, distinctCount: 5 },
    { name: "customer_tier", type: "string", nullCount: 0, distinctCount: 3 },
    { name: "revenue", type: "number", nullCount: 0, distinctCount: 110, min: 450, max: 28500 },
    { name: "cost", type: "number", nullCount: 0, distinctCount: 105, min: 200, max: 19200 },
    { name: "profit", type: "number", nullCount: 0, distinctCount: 112, min: 120, max: 11400 },
    { name: "churn_risk", type: "number", nullCount: 0, distinctCount: 80, min: 0.05, max: 0.88 },
  ],
  data: [
    { order_id: "ORD-9001", order_date: "2026-08-01", region: "North America", category: "Cloud SaaS", customer_tier: "Enterprise", revenue: 14200, cost: 4200, profit: 10000, churn_risk: 0.12 },
    { order_id: "ORD-9002", order_date: "2026-08-02", region: "Europe", category: "Hardware", customer_tier: "Mid-Market", revenue: 8400, cost: 5800, profit: 2600, churn_risk: 0.28 },
    { order_id: "ORD-9003", order_date: "2026-08-03", region: "Asia Pacific", category: "AI Services", customer_tier: "Enterprise", revenue: 22500, cost: 6800, profit: 15700, churn_risk: 0.08 },
    { order_id: "ORD-9004", order_date: "2026-08-04", region: "Latin America", category: "Consulting", customer_tier: "SMB", revenue: 3200, cost: 2100, profit: 1100, churn_risk: 0.45 },
    { order_id: "ORD-9005", order_date: "2026-08-05", region: "North America", category: "AI Services", customer_tier: "Enterprise", revenue: 18900, cost: 5400, profit: 13500, churn_risk: 0.14 },
    { order_id: "ORD-9006", order_date: "2026-08-06", region: "Europe", category: "Cloud SaaS", customer_tier: "Enterprise", revenue: 16400, cost: 4900, profit: 11500, churn_risk: 0.19 },
    { order_id: "ORD-9007", order_date: "2026-08-07", region: "Asia Pacific", category: "Hardware", customer_tier: "Mid-Market", revenue: 9800, cost: 6900, profit: 2900, churn_risk: 0.32 },
    { order_id: "ORD-9008", order_date: "2026-08-08", region: "North America", category: "Support", customer_tier: "SMB", revenue: 2400, cost: 1800, profit: 600, churn_risk: 0.62 },
    { order_id: "ORD-9009", order_date: "2026-08-09", region: "Europe", category: "AI Services", customer_tier: "Enterprise", revenue: 27100, cost: 7900, profit: 19200, churn_risk: 0.09 },
    { order_id: "ORD-9010", order_date: "2026-08-10", region: "North America", category: "Cloud SaaS", customer_tier: "Mid-Market", revenue: 11200, cost: 3800, profit: 7400, churn_risk: 0.22 },
    { order_id: "ORD-9011", order_date: "2026-08-11", region: "Asia Pacific", category: "AI Services", customer_tier: "Enterprise", revenue: 24000, cost: 7100, profit: 16900, churn_risk: 0.11 },
    { order_id: "ORD-9012", order_date: "2026-08-12", region: "Latin America", category: "Cloud SaaS", customer_tier: "SMB", revenue: 4500, cost: 2300, profit: 2200, churn_risk: 0.38 },
    { order_id: "ORD-9013", order_date: "2026-08-13", region: "North America", category: "Hardware", customer_tier: "Enterprise", revenue: 19500, cost: 13200, profit: 6300, churn_risk: 0.25 },
    { order_id: "ORD-9014", order_date: "2026-08-14", region: "Europe", category: "Consulting", customer_tier: "Mid-Market", revenue: 7600, cost: 4200, profit: 3400, churn_risk: 0.31 },
    { order_id: "ORD-9015", order_date: "2026-08-15", region: "Asia Pacific", category: "Support", customer_tier: "SMB", revenue: 3100, cost: 1900, profit: 1200, churn_risk: 0.54 },
  ],
};

// Seed 30 Python, 30 SQL, 30 DAX functions
export const SEEDED_FUNCTIONS: FunctionItem[] = [
  // --- PYTHON BASIC ---
  { id: "py_head", name: "df.head(n)", language: "python", level: "basic", description: "Return the first n rows of the dataframe.", example: "df.head(5)", snippet: "df.head(5)" },
  { id: "py_tail", name: "df.tail(n)", language: "python", level: "basic", description: "Return the last n rows of the dataframe.", example: "df.tail(5)", snippet: "df.tail(5)" },
  { id: "py_info", name: "df.info()", language: "python", level: "basic", description: "Summary of column datatypes and memory usage.", example: "df.info()", snippet: "df.info()" },
  { id: "py_describe", name: "df.describe()", language: "python", level: "basic", description: "Summary statistics (mean, std, min, max, percentiles).", example: "df.describe()", snippet: "df.describe()" },
  { id: "py_shape", name: "df.shape", language: "python", level: "basic", description: "Tuple showing total row and column dimensions.", example: "print(df.shape)", snippet: "print(f'Rows: {df.shape[0]}, Cols: {df.shape[1]}')" },
  { id: "py_columns", name: "df.columns.tolist()", language: "python", level: "basic", description: "List of all column identifiers.", example: "df.columns.tolist()", snippet: "print(df.columns.tolist())" },
  { id: "py_rename", name: "df.rename()", language: "python", level: "basic", description: "Rename one or multiple dataset columns.", example: "df.rename(columns={'revenue': 'total_revenue'})", snippet: "df = df.rename(columns={'revenue': 'total_revenue'})" },
  { id: "py_drop", name: "df.drop(columns=[])", language: "python", level: "basic", description: "Drop specified columns from the active view.", example: "df.drop(columns=['unneeded_col'])", snippet: "df = df.drop(columns=['unneeded_col'])" },
  { id: "py_dropna", name: "df.dropna()", language: "python", level: "basic", description: "Eliminate rows containing missing/null values.", example: "df.dropna(subset=['revenue'])", snippet: "df = df.dropna(subset=['revenue'])" },
  { id: "py_fillna", name: "df.fillna()", language: "python", level: "basic", description: "Impute missing null values with constant or median.", example: "df['profit'].fillna(0)", snippet: "df['profit'] = df['profit'].fillna(0)" },

  // --- PYTHON INTERMEDIATE ---
  { id: "py_groupby", name: "df.groupby().agg()", language: "python", level: "intermediate", description: "Aggregate metric sums and averages by categorical dimensions.", example: "df.groupby('region')['revenue'].sum().reset_index()", snippet: "df_res = df.groupby('region')['revenue'].sum().reset_index()\nprint(df_res)" },
  { id: "py_sort", name: "df.sort_values()", language: "python", level: "intermediate", description: "Sort records ascending or descending by target metrics.", example: "df.sort_values(by='revenue', ascending=False)", snippet: "df = df.sort_values(by='revenue', ascending=False)" },
  { id: "py_calc_col", name: "Calculated Ratio", language: "python", level: "intermediate", description: "Create computed column dividing two numeric fields.", example: "df['margin_pct'] = df['profit'] / df['revenue']", snippet: "df['margin_pct'] = (df['profit'] / df['revenue']) * 100" },
  { id: "py_to_datetime", name: "pd.to_datetime()", language: "python", level: "intermediate", description: "Parse date string representations into datetime objects.", example: "df['order_date'] = pd.to_datetime(df['order_date'])", snippet: "df['order_date'] = pd.to_datetime(df['order_date'])" },
  { id: "py_query", name: "df.query()", language: "python", level: "intermediate", description: "Filter dataframe rows via concise string expressions.", example: "df.query('revenue > 10000 & region == \"Europe\"')", snippet: "df_filtered = df.query('revenue > 10000')" },
  { id: "py_value_counts", name: "df['col'].value_counts()", language: "python", level: "intermediate", description: "Distribution frequencies of categorical attributes.", example: "df['category'].value_counts()", snippet: "print(df['category'].value_counts())" },
  { id: "py_drop_duplicates", name: "df.drop_duplicates()", language: "python", level: "intermediate", description: "Remove duplicate entity rows by key identifier.", example: "df.drop_duplicates(subset=['order_id'])", snippet: "df = df.drop_duplicates(subset=['order_id'])" },
  { id: "py_merge", name: "pd.merge()", language: "python", level: "intermediate", description: "Join two tables with SQL-like left or inner join.", example: "pd.merge(df1, df2, on='customer_id', how='left')", snippet: "df_joined = pd.merge(df, df_meta, on='customer_tier', how='left')" },
  { id: "py_pivot", name: "df.pivot_table()", language: "python", level: "intermediate", description: "Cross-tabulation pivot matrix of values.", example: "df.pivot_table(index='region', columns='category', values='revenue', aggfunc='sum')", snippet: "df_pivot = df.pivot_table(index='region', columns='category', values='revenue', aggfunc='sum')" },
  { id: "py_assign", name: "df.assign()", language: "python", level: "intermediate", description: "Chain assignment of multiple computed columns.", example: "df.assign(tax=lambda x: x.revenue * 0.15)", snippet: "df = df.assign(tax=lambda x: x.revenue * 0.15)" },

  // --- PYTHON ADVANCED ---
  { id: "py_rolling", name: "Rolling 7-Day Window", language: "python", level: "advanced", description: "Moving average smoother over chronological series.", example: "df.rolling(window=7, on='order_date')['revenue'].mean()", snippet: "df['rev_7d_ma'] = df['revenue'].rolling(window=7).mean()" },
  { id: "py_diff", name: "Inter-Order Cycle Diff", language: "python", level: "advanced", description: "Calculate day intervals between chronological transactions.", example: "df.groupby('customer_tier')['order_date'].diff().dt.days", snippet: "df['cycle_diff'] = df.groupby('region')['revenue'].diff()" },
  { id: "py_qcut", name: "pd.qcut() Quantile Binning", language: "python", level: "advanced", description: "Segment dataset into statistical quintiles (RFM analysis).", example: "pd.qcut(df['revenue'], q=5, labels=['Very Low','Low','Med','High','Top'])", snippet: "df['spend_quintile'] = pd.qcut(df['revenue'], q=5, labels=False)" },
  { id: "py_corr", name: "df.corr() Pearson Matrix", language: "python", level: "advanced", description: "Correlation coefficients between numeric metrics.", example: "df.corr(numeric_only=True)", snippet: "corr_matrix = df[['revenue', 'cost', 'profit', 'churn_risk']].corr()\nprint(corr_matrix)" },
  { id: "py_zscore", name: "Z-Score Anomaly Detector", language: "python", level: "advanced", description: "Identify statistical outliers exceeding 3 standard deviations.", example: "np.where((df['revenue'] - df['revenue'].mean()) / df['revenue'].std() > 3, 'Outlier', 'Normal')", snippet: "z = (df['revenue'] - df['revenue'].mean()) / df['revenue'].std()\ndf['is_anomaly'] = z.abs() > 2.5" },
  { id: "py_pct_change", name: "df.pct_change()", language: "python", level: "advanced", description: "Period-over-period percentage expansion.", example: "df['growth_pct'] = df['revenue'].pct_change()", snippet: "df['growth_pct'] = df['revenue'].pct_change() * 100" },
  { id: "py_melt", name: "pd.melt() Wide-to-Long", language: "python", level: "advanced", description: "Unpivot wide matrix attributes into tidy key-value pairs.", example: "pd.melt(df, id_vars=['region'], value_vars=['revenue', 'cost'])", snippet: "df_long = pd.melt(df, id_vars=['region'], value_vars=['revenue', 'cost'])" },
  { id: "py_explode", name: "df.explode()", language: "python", level: "advanced", description: "Explode nested arrays into independent rows.", example: "df.explode('tags')", snippet: "df = df.explode('tags')" },
  { id: "py_crosstab", name: "pd.crosstab()", language: "python", level: "advanced", description: "Contingency frequency matrix for two categories.", example: "pd.crosstab(df['region'], df['category'])", snippet: "print(pd.crosstab(df['region'], df['category']))" },
  { id: "py_select", name: "np.select() Case Multi-Branch", language: "python", level: "advanced", library: "NumPy", description: "Vectorized case statement evaluations.", example: "np.select([df.revenue > 20000], ['Tier 1'], default='Tier 2')", snippet: "conditions = [df['revenue'] > 15000, df['revenue'] > 5000]\nchoices = ['High', 'Medium']\ndf['tier'] = np.select(conditions, choices, default='Low')" },

  // --- PYTHON ECOSYSTEM LIBRARIES (sept_24_2026.tiff) ---
  // 1. Pandas
  { id: "eco_pd_read_csv", name: "pd.read_csv()", language: "python", level: "basic", library: "Pandas", description: "Load CSV files into a Pandas DataFrame.", example: "df = pd.read_csv('dataset.csv')", snippet: "df = pd.read_csv('dataset.csv')\nprint(df.head())" },

  // 2. NumPy (Numerical computing)
  { id: "eco_np_array", name: "np.array()", language: "python", level: "basic", library: "NumPy", description: "Create high-performance numerical arrays.", example: "arr = np.array(df['revenue'])", snippet: "import numpy as np\narr = np.array(df['revenue'])\nprint(arr[:5])" },
  { id: "eco_np_mean", name: "np.mean()", language: "python", level: "basic", library: "NumPy", description: "Calculate arithmetic average values.", example: "np.mean(df['revenue'])", snippet: "avg_rev = np.mean(df['revenue'])\nprint(f'Mean: {avg_rev:.2f}')" },
  { id: "eco_np_median", name: "np.median()", language: "python", level: "basic", library: "NumPy", description: "Find median values in numerical arrays.", example: "np.median(df['revenue'])", snippet: "med_rev = np.median(df['revenue'])\nprint(f'Median: {med_rev:.2f}')" },
  { id: "eco_np_std", name: "np.std()", language: "python", level: "basic", library: "NumPy", description: "Calculate standard deviation of values.", example: "np.std(df['revenue'])", snippet: "std_rev = np.std(df['revenue'])\nprint(f'Std Dev: {std_rev:.2f}')" },
  { id: "eco_np_where", name: "np.where()", language: "python", level: "intermediate", library: "NumPy", description: "Apply vectorized conditional logic.", example: "np.where(df['profit'] > 0, 'Profitable', 'Loss')", snippet: "df['status'] = np.where(df['profit'] > 0, 'Profitable', 'Loss')" },
  { id: "eco_np_percentile", name: "np.percentile()", language: "python", level: "intermediate", library: "NumPy", description: "Calculate dataset percentiles (e.g. P90, P95).", example: "np.percentile(df['revenue'], [50, 90, 95])", snippet: "p50, p90, p95 = np.percentile(df['revenue'], [50, 90, 95])\nprint(p50, p90, p95)" },
  { id: "eco_np_corrcoef", name: "np.corrcoef()", language: "python", level: "advanced", library: "NumPy", description: "Measure Pearson correlation coefficients.", example: "np.corrcoef(df['revenue'], df['profit'])", snippet: "corr = np.corrcoef(df['revenue'], df['profit'])[0, 1]\nprint(f'Correlation: {corr:.3f}')" },

  // 3. Matplotlib (Core data visualization)
  { id: "eco_plt_plot", name: "plt.plot()", language: "python", level: "basic", library: "Matplotlib", description: "Create line charts for trends over time.", example: "plt.plot(df['revenue'])", snippet: "import matplotlib.pyplot as plt\nplt.plot(df['revenue'])\nplt.title('Revenue Trend')\nplt.show()" },
  { id: "eco_plt_bar", name: "plt.bar()", language: "python", level: "basic", library: "Matplotlib", description: "Create vertical or horizontal bar charts.", example: "plt.bar(df['region'], df['revenue'])", snippet: "grouped = df.groupby('region')['revenue'].sum()\nplt.bar(grouped.index, grouped.values)\nplt.show()" },
  { id: "eco_plt_scatter", name: "plt.scatter()", language: "python", level: "basic", library: "Matplotlib", description: "Visualize relationships between two numeric variables.", example: "plt.scatter(df['revenue'], df['profit'])", snippet: "plt.scatter(df['revenue'], df['profit'], alpha=0.7)\nplt.xlabel('Revenue')\nplt.ylabel('Profit')" },
  { id: "eco_plt_hist", name: "plt.hist()", language: "python", level: "basic", library: "Matplotlib", description: "Show frequency distributions via histograms.", example: "plt.hist(df['revenue'], bins=20)", snippet: "plt.hist(df['revenue'], bins=20, edgecolor='black')\nplt.title('Revenue Distribution')" },
  { id: "eco_plt_boxplot", name: "plt.boxplot()", language: "python", level: "intermediate", library: "Matplotlib", description: "Identify spread, quartiles, and statistical outliers.", example: "plt.boxplot(df['revenue'])", snippet: "plt.boxplot(df['revenue'])\nplt.title('Revenue Spread & Outliers')" },
  { id: "eco_plt_labels", name: "plt.xlabel() / plt.ylabel()", language: "python", level: "basic", library: "Matplotlib", description: "Label chart X and Y axes clearly.", example: "plt.xlabel('Region'); plt.ylabel('Revenue ($)')", snippet: "plt.xlabel('Region')\nplt.ylabel('Revenue ($)')" },
  { id: "eco_plt_subplots", name: "plt.subplots()", language: "python", level: "intermediate", library: "Matplotlib", description: "Create multiple chart areas in a grid layout.", example: "fig, axes = plt.subplots(1, 2, figsize=(10, 4))", snippet: "fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))\nax1.hist(df['revenue'])\nax2.hist(df['profit'])" },

  // 4. Plotly (Interactive visualization)
  { id: "eco_px_line", name: "px.line()", language: "python", level: "basic", library: "Plotly", description: "Create interactive line charts with hover tooltips.", example: "px.line(df, x='order_date', y='revenue', color='region')", snippet: "import plotly.express as px\nfig = px.line(df, x='order_date', y='revenue', color='region')\nfig.show()" },
  { id: "eco_px_bar", name: "px.bar()", language: "python", level: "basic", library: "Plotly", description: "Create interactive stacked or grouped bar charts.", example: "px.bar(df, x='region', y='revenue', color='category')", snippet: "fig = px.bar(df, x='region', y='revenue', color='category', barmode='group')\nfig.show()" },
  { id: "eco_px_scatter", name: "px.scatter()", language: "python", level: "basic", library: "Plotly", description: "Explore multi-variable relationships interactively.", example: "px.scatter(df, x='revenue', y='profit', color='region')", snippet: "fig = px.scatter(df, x='revenue', y='profit', color='region', hover_data=['category'])\nfig.show()" },
  { id: "eco_px_hist", name: "px.histogram()", language: "python", level: "basic", library: "Plotly", description: "Analyze distributions with interactive binning.", example: "px.histogram(df, x='revenue', nbins=25)", snippet: "fig = px.histogram(df, x='revenue', color='region', nbins=25)\nfig.show()" },
  { id: "eco_px_box", name: "px.box()", language: "python", level: "intermediate", library: "Plotly", description: "Visualize distributions and outliers interactively.", example: "px.box(df, x='region', y='revenue')", snippet: "fig = px.box(df, x='region', y='revenue', points='outliers')\nfig.show()" },
  { id: "eco_px_pie", name: "px.pie()", language: "python", level: "basic", library: "Plotly", description: "Show category proportions as interactive pie/donut charts.", example: "px.pie(df, names='region', values='revenue')", snippet: "fig = px.pie(df, names='region', values='revenue', hole=0.4)\nfig.show()" },
  { id: "eco_px_layout", name: "fig.update_layout()", language: "python", level: "intermediate", library: "Plotly", description: "Customize chart title, theme, legends, and margins.", example: "fig.update_layout(title='Revenue by Region', template='plotly_white')", snippet: "fig.update_layout(title='Revenue Overview', template='plotly_white', hovermode='x unified')" },

  // 5. SciPy (Scientific & statistical analysis)
  { id: "eco_sp_ttest", name: "stats.ttest_ind()", language: "python", level: "intermediate", library: "SciPy", description: "Compare two independent group means for significance.", example: "stats.ttest_ind(group_a, group_b)", snippet: "from scipy import stats\nt_stat, p_val = stats.ttest_ind(df[df['region']=='North America']['revenue'], df[df['region']=='Europe']['revenue'])\nprint(f't={t_stat:.3f}, p={p_val:.4f}')" },
  { id: "eco_sp_pearsonr", name: "stats.pearsonr()", language: "python", level: "intermediate", library: "SciPy", description: "Measure linear correlation and p-value.", example: "stats.pearsonr(df['revenue'], df['profit'])", snippet: "r, p = stats.pearsonr(df['revenue'], df['profit'])\nprint(f'Pearson r={r:.3f}, p={p:.4f}')" },
  { id: "eco_sp_spearmanr", name: "stats.spearmanr()", language: "python", level: "intermediate", library: "SciPy", description: "Measure monotonic rank correlation.", example: "stats.spearmanr(df['revenue'], df['profit'])", snippet: "rho, p = stats.spearmanr(df['revenue'], df['profit'])\nprint(f'Spearman rho={rho:.3f}, p={p:.4f}')" },
  { id: "eco_sp_chi2", name: "stats.chi2_contingency()", language: "python", level: "advanced", library: "SciPy", description: "Test independence between categorical variables.", example: "stats.chi2_contingency(pd.crosstab(df['region'], df['category']))", snippet: "ct = pd.crosstab(df['region'], df['category'])\nchi2, p, dof, _ = stats.chi2_contingency(ct)\nprint(f'Chi2={chi2:.2f}, p={p:.4f}')" },
  { id: "eco_sp_normaltest", name: "stats.normaltest()", language: "python", level: "advanced", library: "SciPy", description: "Test whether a sample follows a normal distribution.", example: "stats.normaltest(df['revenue'])", snippet: "stat, p = stats.normaltest(df['revenue'])\nprint(f'Normality p={p:.4f}')" },
  { id: "eco_sp_zscore", name: "stats.zscore()", language: "python", level: "intermediate", library: "SciPy", description: "Standardize numerical values into Z-scores.", example: "stats.zscore(df['revenue'])", snippet: "df['rev_zscore'] = stats.zscore(df['revenue'])" },
  { id: "eco_sp_minimize", name: "optimize.minimize()", language: "python", level: "advanced", library: "SciPy", description: "Solve numerical optimization problems.", example: "optimize.minimize(loss_fn, x0=[0.0])", snippet: "from scipy import optimize\nres = optimize.minimize(lambda x: (x[0] - 5)**2, x0=[0.0])\nprint(res.x)" },

  // 6. Statsmodels (Statistical modeling)
  { id: "eco_sm_ols", name: "sm.OLS()", language: "python", level: "intermediate", library: "Statsmodels", description: "Build Ordinary Least Squares linear regression models.", example: "sm.OLS(y, X).fit()", snippet: "import statsmodels.api as sm\nX = sm.add_constant(df[['cost']])\nmodel = sm.OLS(df['revenue'], X).fit()\nprint(model.summary())" },
  { id: "eco_sm_logit", name: "sm.Logit()", language: "python", level: "advanced", library: "Statsmodels", description: "Build logistic regression models for binary outcomes.", example: "sm.Logit(y, X).fit()", snippet: "model = sm.Logit(y_binary, sm.add_constant(X)).fit()\nprint(model.summary())" },
  { id: "eco_sm_anova", name: "anova_lm()", language: "python", level: "advanced", library: "Statsmodels", description: "Run ANOVA variance analysis on fitted models.", example: "sm.stats.anova_lm(ols_model, typ=2)", snippet: "from statsmodels.stats.anova import anova_lm\nprint(anova_lm(model, typ=2))" },
  { id: "eco_sm_tsa", name: "sm.tsa", language: "python", level: "advanced", library: "Statsmodels", description: "Analyze time-series data with ARIMA and SARIMAX.", example: "sm.tsa.ARIMA(df['revenue'], order=(1,1,1)).fit()", snippet: "arima = sm.tsa.ARIMA(df['revenue'], order=(1, 1, 1)).fit()\nprint(arima.forecast(steps=5))" },
  { id: "eco_sm_acf", name: "acf()", language: "python", level: "advanced", library: "Statsmodels", description: "Measure autocorrelation across time lags.", example: "sm.tsa.acf(df['revenue'], nlags=12)", snippet: "from statsmodels.tsa.stattools import acf\nprint(acf(df['revenue'], nlags=10))" },
  { id: "eco_sm_decomp", name: "seasonal_decompose()", language: "python", level: "advanced", library: "Statsmodels", description: "Separate time-series into trend, seasonal, and residual.", example: "sm.tsa.seasonal_decompose(df['revenue'], period=7)", snippet: "from statsmodels.tsa.seasonal import seasonal_decompose\ndecomp = seasonal_decompose(df['revenue'], model='additive', period=7)" },
  { id: "eco_sm_summary", name: "model.summary()", language: "python", level: "intermediate", library: "Statsmodels", description: "Inspect R-squared, p-values, AIC, and coefficients.", example: "print(model.summary())", snippet: "print(model.summary())" },

  // 7. Scikit-learn (Machine learning & preprocessing)
  { id: "eco_sk_split", name: "train_test_split()", language: "python", level: "basic", library: "Scikit-learn", description: "Split training and testing datasets reproducibly.", example: "train_test_split(X, y, test_size=0.2, random_state=42)", snippet: "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)" },
  { id: "eco_sk_scaler", name: "StandardScaler()", language: "python", level: "intermediate", library: "Scikit-learn", description: "Standardize numerical features to zero mean & unit variance.", example: "StandardScaler().fit_transform(X_train)", snippet: "from sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X_train)" },
  { id: "eco_sk_ohe", name: "OneHotEncoder()", language: "python", level: "intermediate", library: "Scikit-learn", description: "Encode categorical variables into binary columns.", example: "OneHotEncoder(sparse_output=False).fit_transform(df[['region']])", snippet: "from sklearn.preprocessing import OneHotEncoder\nenc = OneHotEncoder(sparse_output=False)\nencoded = enc.fit_transform(df[['region']])" },
  { id: "eco_sk_linreg", name: "LinearRegression()", language: "python", level: "intermediate", library: "Scikit-learn", description: "Predict continuous numeric outcomes.", example: "LinearRegression().fit(X_train, y_train)", snippet: "from sklearn.linear_model import LinearRegression\nreg = LinearRegression().fit(X_train, y_train)\npreds = reg.predict(X_test)" },
  { id: "eco_sk_logreg", name: "LogisticRegression()", language: "python", level: "intermediate", library: "Scikit-learn", description: "Perform binary or multiclass classification.", example: "LogisticRegression().fit(X_train, y_train)", snippet: "from sklearn.linear_model import LogisticRegression\nclf = LogisticRegression(max_iter=1000).fit(X_train, y_train)" },
  { id: "eco_sk_kmeans", name: "KMeans()", language: "python", level: "advanced", library: "Scikit-learn", description: "Create unsupervised customer/data clusters.", example: "KMeans(n_clusters=3, random_state=42).fit_predict(X_scaled)", snippet: "from sklearn.cluster import KMeans\ndf['cluster'] = KMeans(n_clusters=3, random_state=42).fit_predict(X_scaled)" },
  { id: "eco_sk_mse", name: "mean_squared_error()", language: "python", level: "intermediate", library: "Scikit-learn", description: "Evaluate regression prediction error.", example: "mean_squared_error(y_test, preds)", snippet: "from sklearn.metrics import mean_squared_error\nmse = mean_squared_error(y_test, preds)\nprint(f'MSE: {mse:.2f}')" },

  // 8. OpenPyXL (Excel automation)
  { id: "eco_xl_load", name: "load_workbook()", language: "python", level: "basic", library: "OpenPyXL", description: "Open existing Excel (.xlsx) workbooks.", example: "wb = load_workbook('report.xlsx')", snippet: "from openpyxl import load_workbook\nwb = load_workbook('report.xlsx')\nws = wb.active" },
  { id: "eco_xl_wb", name: "Workbook()", language: "python", level: "basic", library: "OpenPyXL", description: "Create new Excel workbooks programmatically.", example: "wb = Workbook(); ws = wb.active", snippet: "from openpyxl import Workbook\nwb = Workbook()\nws = wb.active\nws.title = 'Summary'" },
  { id: "eco_xl_cell", name: "worksheet.cell()", language: "python", level: "basic", library: "OpenPyXL", description: "Read or write individual worksheet cells.", example: "ws.cell(row=1, column=1, value='Revenue')", snippet: "ws.cell(row=1, column=1, value='Total Revenue')" },
  { id: "eco_xl_append", name: "ws.append()", language: "python", level: "basic", library: "OpenPyXL", description: "Append new rows to an Excel worksheet.", example: "ws.append(['North America', 125000])", snippet: "for row in df.values.tolist():\n    ws.append(row)" },
  { id: "eco_xl_iter", name: "ws.iter_rows()", language: "python", level: "intermediate", library: "OpenPyXL", description: "Iterate and process multiple worksheet rows.", example: "for row in ws.iter_rows(min_row=2, values_only=True): ...", snippet: "rows = list(ws.iter_rows(min_row=2, values_only=True))\nprint(rows[:5])" },
  { id: "eco_xl_charts", name: "openpyxl.chart", language: "python", level: "advanced", library: "OpenPyXL", description: "Embed native Excel bar/line charts in sheets.", example: "chart = BarChart(); ws.add_chart(chart, 'E2')", snippet: "from openpyxl.chart import BarChart, Reference\nchart = BarChart()\nws.add_chart(chart, 'E2')" },
  { id: "eco_xl_styles", name: "openpyxl.styles", language: "python", level: "intermediate", library: "OpenPyXL", description: "Format Excel fonts, fills, borders, and alignment.", example: "cell.font = Font(bold=True, color='0284C7')", snippet: "from openpyxl.styles import Font\nws['A1'].font = Font(bold=True, color='0284C7')" },

  // 9. Polars (High-performance data processing)
  { id: "eco_pl_read_csv", name: "pl.read_csv()", language: "python", level: "basic", library: "Polars", description: "Load CSV datasets at Rust-native speed.", example: "df_pl = pl.read_csv('dataset.csv')", snippet: "import polars as pl\ndf_pl = pl.read_csv('dataset.csv')\nprint(df_pl.head())" },
  { id: "eco_pl_select", name: "df.select()", language: "python", level: "basic", library: "Polars", description: "Select and project columns in Polars.", example: "df_pl.select(['region', 'revenue'])", snippet: "print(df_pl.select(['region', 'revenue']))" },
  { id: "eco_pl_filter", name: "df.filter()", language: "python", level: "basic", library: "Polars", description: "Filter dataset rows using Polars expressions.", example: "df_pl.filter(pl.col('revenue') > 10000)", snippet: "high_rev = df_pl.filter(pl.col('revenue') > 10000)\nprint(high_rev)" },
  { id: "eco_pl_with_cols", name: "df.with_columns()", language: "python", level: "intermediate", library: "Polars", description: "Create or transform columns in parallel.", example: "df_pl.with_columns((pl.col('profit') / pl.col('revenue')).alias('margin'))", snippet: "df_pl = df_pl.with_columns((pl.col('profit') / pl.col('revenue')).alias('margin'))" },
  { id: "eco_pl_groupby", name: "df.group_by()", language: "python", level: "intermediate", library: "Polars", description: "Aggregate grouped data with lazy/eager expressions.", example: "df_pl.group_by('region').agg(pl.col('revenue').sum())", snippet: "summary = df_pl.group_by('region').agg(pl.col('revenue').sum())\nprint(summary)" },
  { id: "eco_pl_join", name: "df.join()", language: "python", level: "intermediate", library: "Polars", description: "Combine two Polars DataFrames efficiently.", example: "df_pl.join(df_meta, on='region', how='left')", snippet: "joined = df_pl.join(df_meta, on='region', how='left')" },
  { id: "eco_pl_sort", name: "df.sort()", language: "python", level: "basic", library: "Polars", description: "Order dataset values ascending or descending.", example: "df_pl.sort('revenue', descending=True)", snippet: "sorted_df = df_pl.sort('revenue', descending=True)\nprint(sorted_df.head(10))" },

  // --- SQL (DUCKDB) BASIC ---
  { id: "sql_select", name: "SELECT Preview", language: "sql", level: "basic", description: "Preview top records from current table.", example: "SELECT * FROM sales LIMIT 10;", snippet: "SELECT * FROM sales LIMIT 10;" },
  { id: "sql_count", name: "COUNT(*) Aggregation", language: "sql", level: "basic", description: "Count volume of records in table.", example: "SELECT COUNT(*) AS total_rows FROM sales;", snippet: "SELECT COUNT(*) AS total_rows FROM sales;" },
  { id: "sql_distinct", name: "SELECT DISTINCT", language: "sql", level: "basic", description: "List distinct categorical values.", example: "SELECT DISTINCT region FROM sales;", snippet: "SELECT DISTINCT region FROM sales;" },
  { id: "sql_where", name: "WHERE Conditional Filter", language: "sql", level: "basic", description: "Filter rows matching numeric or text predicates.", example: "SELECT * FROM sales WHERE revenue > 10000;", snippet: "SELECT * FROM sales WHERE revenue > 10000;" },
  { id: "sql_order", name: "ORDER BY Sort", language: "sql", level: "basic", description: "Order output records descending by revenue.", example: "SELECT * FROM sales ORDER BY revenue DESC;", snippet: "SELECT * FROM sales ORDER BY revenue DESC LIMIT 20;" },
  { id: "sql_group", name: "GROUP BY Summation", language: "sql", level: "basic", description: "Group records and sum numerical attributes.", example: "SELECT region, SUM(revenue) AS total_rev FROM sales GROUP BY 1;", snippet: "SELECT region, SUM(revenue) AS total_revenue FROM sales GROUP BY 1;" },
  { id: "sql_avg", name: "AVG() Calculation", language: "sql", level: "basic", description: "Calculate arithmetic mean of column.", example: "SELECT AVG(profit) AS mean_profit FROM sales;", snippet: "SELECT AVG(profit) AS mean_profit FROM sales;" },
  { id: "sql_minmax", name: "MIN() & MAX() Bounds", language: "sql", level: "basic", description: "Identify boundary values of numerical metric.", example: "SELECT MIN(revenue) AS min_rev, MAX(revenue) AS max_rev FROM sales;", snippet: "SELECT MIN(revenue) AS min_rev, MAX(revenue) AS max_rev FROM sales;" },
  { id: "sql_upper", name: "UPPER() / LOWER()", language: "sql", level: "basic", description: "Transform string casing for normalization.", example: "SELECT UPPER(category) FROM sales;", snippet: "SELECT UPPER(category) AS category_upper FROM sales;" },
  { id: "sql_coalesce", name: "COALESCE() Null Fallback", language: "sql", level: "basic", description: "Return fallback value if field is null.", example: "SELECT COALESCE(customer_tier, 'Unclassified') FROM sales;", snippet: "SELECT COALESCE(customer_tier, 'Standard') AS tier FROM sales;" },

  // --- SQL INTERMEDIATE ---
  { id: "sql_month_cadence", name: "DATE_TRUNC('month')", language: "sql", level: "intermediate", description: "Bucket chronological records into monthly intervals.", example: "SELECT DATE_TRUNC('month', order_date) AS month, SUM(revenue) FROM sales GROUP BY 1;", snippet: "SELECT DATE_TRUNC('month', order_date) AS month, SUM(revenue) AS rev FROM sales GROUP BY 1 ORDER BY 1;" },
  { id: "sql_having", name: "HAVING Threshold Filter", language: "sql", level: "intermediate", description: "Filter post-aggregation metrics.", example: "SELECT category, SUM(revenue) FROM sales GROUP BY 1 HAVING SUM(revenue) > 50000;", snippet: "SELECT category, SUM(revenue) AS total_rev FROM sales GROUP BY 1 HAVING SUM(revenue) > 30000;" },
  { id: "sql_case", name: "CASE WHEN Logic", language: "sql", level: "intermediate", description: "Conditional branch classification in SQL.", example: "SELECT order_id, CASE WHEN revenue > 15000 THEN 'VIP' ELSE 'Standard' END AS status FROM sales;", snippet: "SELECT order_id, revenue, CASE WHEN revenue > 15000 THEN 'VIP' ELSE 'Standard' END AS tier FROM sales;" },
  { id: "sql_round", name: "ROUND() Decimals", language: "sql", level: "intermediate", description: "Format float metric to two decimal places.", example: "SELECT ROUND(profit / revenue * 100, 2) AS margin_pct FROM sales;", snippet: "SELECT ROUND(profit / revenue * 100, 2) AS margin_pct FROM sales;" },
  { id: "sql_datediff", name: "DATEDIFF('day')", language: "sql", level: "intermediate", description: "Calculate elapsed calendar days between two dates.", example: "SELECT DATEDIFF('day', start_date, end_date) FROM sales;", snippet: "SELECT DATEDIFF('day', order_date, CURRENT_DATE) AS days_ago FROM sales;" },
  { id: "sql_concat", name: "CONCAT() String Merge", language: "sql", level: "intermediate", description: "Join multiple strings into composite identifier.", example: "SELECT CONCAT(region, ' - ', category) AS segment FROM sales;", snippet: "SELECT CONCAT(region, ' - ', category) AS segment, revenue FROM sales;" },
  { id: "sql_cast", name: "CAST() Type Conversion", language: "sql", level: "intermediate", description: "Cast value to explicit numeric or varchar type.", example: "SELECT CAST(revenue AS INTEGER) FROM sales;", snippet: "SELECT CAST(revenue AS INTEGER) AS rev_int FROM sales;" },
  { id: "sql_regex", name: "REGEXP_MATCHES()", language: "sql", level: "intermediate", description: "DuckDB regex pattern evaluator.", example: "SELECT * FROM sales WHERE REGEXP_MATCHES(order_id, '^ORD-[0-9]+');", snippet: "SELECT * FROM sales WHERE REGEXP_MATCHES(order_id, '^ORD-[0-9]+');" },
  { id: "sql_count_dist", name: "COUNT(DISTINCT entity)", language: "sql", level: "intermediate", description: "Count unique occurrences of categorical entities.", example: "SELECT category, COUNT(DISTINCT customer_tier) FROM sales GROUP BY 1;", snippet: "SELECT category, COUNT(DISTINCT customer_tier) AS unique_tiers FROM sales GROUP BY 1;" },
  { id: "sql_subquery", name: "Subquery Filter", language: "sql", level: "intermediate", description: "Filter records using results of nested query.", example: "SELECT * FROM sales WHERE revenue > (SELECT AVG(revenue) FROM sales);", snippet: "SELECT * FROM sales WHERE revenue > (SELECT AVG(revenue) FROM sales);" },

  // --- SQL ADVANCED ---
  { id: "sql_running_sum", name: "SUM() OVER Running Total", language: "sql", level: "advanced", description: "Cumulative running total partitioned by region.", example: "SUM(revenue) OVER (PARTITION BY region ORDER BY order_date) AS running_rev", snippet: "SELECT order_date, region, revenue, SUM(revenue) OVER (PARTITION BY region ORDER BY order_date) AS running_rev FROM sales;" },
  { id: "sql_row_number", name: "ROW_NUMBER() Ranking", language: "sql", level: "advanced", description: "Assign sequential ranking for deduplication.", example: "ROW_NUMBER() OVER (PARTITION BY region ORDER BY revenue DESC) AS rank", snippet: "SELECT region, category, revenue, ROW_NUMBER() OVER (PARTITION BY region ORDER BY revenue DESC) AS rnk FROM sales;" },
  { id: "sql_lag", name: "LAG() Prior Period Delta", language: "sql", level: "advanced", description: "Fetch previous row value to compute period growth.", example: "LAG(revenue, 1) OVER (ORDER BY order_date) AS prev_rev", snippet: "SELECT order_date, revenue, LAG(revenue, 1) OVER (ORDER BY order_date) AS prev_rev FROM sales;" },
  { id: "sql_ntile", name: "NTILE(4) Quartile Buckets", language: "sql", level: "advanced", description: "Divide dataset into four even statistical quartiles.", example: "NTILE(4) OVER (ORDER BY revenue) AS quartile", snippet: "SELECT order_id, revenue, NTILE(4) OVER (ORDER BY revenue) AS quartile FROM sales;" },
  { id: "sql_cte", name: "WITH CTE Modular Pipeline", language: "sql", level: "advanced", description: "Common Table Expression for readable transformations.", example: "WITH regional_rev AS (SELECT region, SUM(revenue) AS total FROM sales GROUP BY 1) SELECT * FROM regional_rev;", snippet: "WITH summary AS (\n  SELECT region, SUM(revenue) AS total, AVG(profit) AS avg_profit\n  FROM sales GROUP BY 1\n)\nSELECT * FROM summary WHERE total > 20000;" },
  { id: "sql_qualify", name: "QUALIFY Deduplication", language: "sql", level: "advanced", description: "DuckDB native window filter without nested subquery.", example: "QUALIFY ROW_NUMBER() OVER (PARTITION BY region ORDER BY revenue DESC) = 1", snippet: "SELECT region, category, revenue FROM sales QUALIFY ROW_NUMBER() OVER (PARTITION BY region ORDER BY revenue DESC) = 1;" },
  { id: "sql_approx_count", name: "APPROX_COUNT_DISTINCT()", language: "sql", level: "advanced", description: "HyperLogLog cardinality estimator for massive datasets.", example: "SELECT APPROX_COUNT_DISTINCT(order_id) FROM sales;", snippet: "SELECT APPROX_COUNT_DISTINCT(order_id) AS approx_unique_orders FROM sales;" },
  { id: "sql_median", name: "MEDIAN() Exact Centroid", language: "sql", level: "advanced", description: "Calculate exact statistical 50th percentile.", example: "SELECT MEDIAN(revenue) FROM sales;", snippet: "SELECT region, MEDIAN(revenue) AS median_rev FROM sales GROUP BY 1;" },
  { id: "sql_pivot", name: "DuckDB PIVOT Statement", language: "sql", level: "advanced", description: "Native SQL pivoting wide transformation.", example: "PIVOT sales ON category USING SUM(revenue);", snippet: "PIVOT sales ON category USING SUM(revenue);" },
  { id: "sql_window_pct", name: "Ratio to Total OVER()", language: "sql", level: "advanced", description: "Compute each row's percentage contribution to grand total.", example: "revenue / SUM(revenue) OVER () * 100 AS pct_of_total", snippet: "SELECT category, SUM(revenue) AS cat_rev, ROUND(SUM(revenue) / SUM(SUM(revenue)) OVER () * 100, 2) AS pct_of_total FROM sales GROUP BY 1;" },

  // --- DAX (POWER BI) BASIC ---
  { id: "dax_sum", name: "Total Sales = SUM()", language: "dax", level: "basic", description: "Grand sum of column metric.", example: "Total Sales = SUM(Sales[Revenue])", snippet: "Total Sales = SUM(Sales[Revenue])" },
  { id: "dax_avg", name: "Average Order Value = AVERAGE()", language: "dax", level: "basic", description: "Mean order size.", example: "AOV = AVERAGE(Sales[Revenue])", snippet: "AOV = AVERAGE(Sales[Revenue])" },
  { id: "dax_count", name: "Total Orders = COUNTROWS()", language: "dax", level: "basic", description: "Count records in active table view.", example: "Total Orders = COUNTROWS(Sales)", snippet: "Total Orders = COUNTROWS(Sales)" },
  { id: "dax_dist_count", name: "Distinct Entities = DISTINCTCOUNT()", language: "dax", level: "basic", description: "Count unique customer IDs.", example: "Unique Customers = DISTINCTCOUNT(Sales[CustomerID])", snippet: "Unique Customers = DISTINCTCOUNT(Sales[CustomerID])" },
  { id: "dax_min", name: "Minimum Bound = MIN()", language: "dax", level: "basic", description: "Minimum value in field.", example: "Min Deal = MIN(Sales[Revenue])", snippet: "Min Deal = MIN(Sales[Revenue])" },
  { id: "dax_max", name: "Maximum Bound = MAX()", language: "dax", level: "basic", description: "Maximum value in field.", example: "Max Deal = MAX(Sales[Revenue])", snippet: "Max Deal = MAX(Sales[Revenue])" },
  { id: "dax_divide", name: "Safe Margin % = DIVIDE()", language: "dax", level: "basic", description: "Safe division guarded against zero denominators.", example: "Margin % = DIVIDE([Total Profit], [Total Sales], 0)", snippet: "Margin % = DIVIDE([Total Profit], [Total Sales], 0)" },
  { id: "dax_profit", name: "Profit = SUM(Sales[Profit])", language: "dax", level: "basic", description: "Total profit summation.", example: "Total Profit = SUM(Sales[Profit])", snippet: "Total Profit = SUM(Sales[Profit])" },
  { id: "dax_year", name: "Order Year = YEAR()", language: "dax", level: "basic", description: "Extract calendar year.", example: "Order Year = YEAR(Sales[OrderDate])", snippet: "Order Year = YEAR(Sales[OrderDate])" },
  { id: "dax_month", name: "Order Month = MONTH()", language: "dax", level: "basic", description: "Extract calendar month index.", example: "Order Month = MONTH(Sales[OrderDate])", snippet: "Order Month = MONTH(Sales[OrderDate])" },

  // --- DAX INTERMEDIATE ---
  { id: "dax_calculate", name: "US Sales = CALCULATE()", language: "dax", level: "intermediate", description: "Modify filter context for specific region.", example: "US Sales = CALCULATE([Total Sales], Sales[Region] = \"North America\")", snippet: "US Sales = CALCULATE([Total Sales], Sales[Region] = \"North America\")" },
  { id: "dax_filter_iter", name: "High Value Orders = FILTER()", language: "dax", level: "intermediate", description: "Iterate table and filter records > threshold.", example: "High Deals = COUNTROWS(FILTER(Sales, Sales[Revenue] > 10000))", snippet: "High Deals = COUNTROWS(FILTER(Sales, Sales[Revenue] > 10000))" },
  { id: "dax_all", name: "All Regions = ALL()", language: "dax", level: "intermediate", description: "Remove regional filter to compute denominator for shares.", example: "All Region Sales = CALCULATE([Total Sales], ALL(Sales[Region]))", snippet: "All Region Sales = CALCULATE([Total Sales], ALL(Sales[Region]))" },
  { id: "dax_share", name: "Sales Share % = DIVIDE([Total], [All])", language: "dax", level: "intermediate", description: "Calculate percentage contribution to global total.", example: "Regional Share % = DIVIDE([Total Sales], [All Region Sales])", snippet: "Regional Share % = DIVIDE([Total Sales], [All Region Sales], 0)" },
  { id: "dax_ytd", name: "Sales YTD = TOTALYTD()", language: "dax", level: "intermediate", description: "Cumulative year-to-date time intelligence.", example: "Sales YTD = TOTALYTD([Total Sales], Dates[Date])", snippet: "Sales YTD = TOTALYTD([Total Sales], Dates[Date])" },
  { id: "dax_qtd", name: "Sales QTD = TOTALQTD()", language: "dax", level: "intermediate", description: "Quarter-to-date aggregation.", example: "Sales QTD = TOTALQTD([Total Sales], Dates[Date])", snippet: "Sales QTD = TOTALQTD([Total Sales], Dates[Date])" },
  { id: "dax_mtd", name: "Sales MTD = TOTALMTD()", language: "dax", level: "intermediate", description: "Month-to-date aggregation.", example: "Sales MTD = TOTALMTD([Total Sales], Dates[Date])", snippet: "Sales MTD = TOTALMTD([Total Sales], Dates[Date])" },
  { id: "dax_sply", name: "Sales SPLY = SAMEPERIODLASTYEAR()", language: "dax", level: "intermediate", description: "Prior year comparison for variance analysis.", example: "Sales Prior Year = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Dates[Date]))", snippet: "Sales Prior Year = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Dates[Date]))" },
  { id: "dax_yoy", name: "YoY Growth = [Total] - [Prior Year]", language: "dax", level: "intermediate", description: "Absolute variance compared to previous year.", example: "YoY Growth = [Total Sales] - [Sales Prior Year]", snippet: "YoY Growth = [Total Sales] - [Sales Prior Year]" },
  { id: "dax_yoy_pct", name: "YoY Growth % = DIVIDE(YoY, Prior)", language: "dax", level: "intermediate", description: "Percentage growth rate compared to prior year.", example: "YoY Growth % = DIVIDE([YoY Growth], [Sales Prior Year])", snippet: "YoY Growth % = DIVIDE([YoY Growth], [Sales Prior Year], 0)" },

  // --- DAX ADVANCED ---
  { id: "dax_sumx", name: "SUMX() Iterative Context", language: "dax", level: "advanced", description: "Compute row-by-row expressions before sum.", example: "Revenue Gross = SUMX(Sales, Sales[Units] * Sales[UnitPrice])", snippet: "Revenue Gross = SUMX(Sales, Sales[Units] * Sales[UnitPrice])" },
  { id: "dax_topn", name: "Top 5 Deals = TOPN()", language: "dax", level: "advanced", description: "Filter table to the top N performers.", example: "Top 5 Sales = CALCULATE([Total Sales], TOPN(5, Customers, [Total Sales]))", snippet: "Top 5 Sales = CALCULATE([Total Sales], TOPN(5, Customers, [Total Sales]))" },
  { id: "dax_rolling_30", name: "30-Day Rolling = DATESINPERIOD()", language: "dax", level: "advanced", description: "Rolling 30-day window aggregation.", example: "Sales 30D = CALCULATE([Total Sales], DATESINPERIOD(Dates[Date], MAX(Dates[Date]), -30, DAY))", snippet: "Sales 30D = CALCULATE([Total Sales], DATESINPERIOD(Dates[Date], MAX(Dates[Date]), -30, DAY))" },
  { id: "dax_customer_tier", name: "Customer Tier = IF(Nested)", language: "dax", level: "advanced", description: "Classify customers into Enterprise, Mid-Market, SMB.", example: "Tier = IF([Total Sales] > 20000, \"Enterprise\", IF([Total Sales] > 5000, \"Mid-Market\", \"SMB\"))", snippet: "Tier = IF([Total Sales] > 20000, \"Enterprise\", IF([Total Sales] > 5000, \"Mid-Market\", \"SMB\"))" },
  { id: "dax_active_90", name: "Active Customers 90D", language: "dax", level: "advanced", description: "Count customers active within last 90 calendar days.", example: "Active 90D = CALCULATE(DISTINCTCOUNT(Sales[CustomerID]), DATESINPERIOD(Dates[Date], LASTDATE(Dates[Date]), -90, DAY))", snippet: "Active 90D = CALCULATE(DISTINCTCOUNT(Sales[CustomerID]), DATESINPERIOD(Dates[Date], LASTDATE(Dates[Date]), -90, DAY))" },
  { id: "dax_churn_delta", name: "Churn Delta = Total - Active", language: "dax", level: "advanced", description: "Dormant accounts calculation.", example: "Churned Accounts = [Total Customers] - [Active 90D]", snippet: "Churned Accounts = [Total Customers] - [Active 90D]" },
  { id: "dax_allselected", name: "ALLSELECTED() Dynamic Baseline", language: "dax", level: "advanced", description: "Compute ratio against currently sliced dashboard selections.", example: "Selected Total = CALCULATE([Total Sales], ALLSELECTED(Sales))", snippet: "Selected Total = CALCULATE([Total Sales], ALLSELECTED(Sales))" },
  { id: "dax_rankx", name: "RANKX() Product Ranking", language: "dax", level: "advanced", description: "Dense ranking of entities by metric value.", example: "Rank = RANKX(ALL(Products[Category]), [Total Sales], , DESC, Dense)", snippet: "Rank = RANKX(ALL(Products[Category]), [Total Sales], , DESC, Dense)" },
  { id: "dax_medianx", name: "MEDIANX() Iterative Median", language: "dax", level: "advanced", description: "Iterative median transaction evaluation.", example: "Median Deal = MEDIANX(Sales, [Total Sales])", snippet: "Median Deal = MEDIANX(Sales, [Total Sales])" },
  { id: "dax_pareto", name: "Cumulative % Pareto Curve", language: "dax", level: "advanced", description: "Pareto 80/20 distribution calculation.", example: "Cumulative % = DIVIDE(CALCULATE([Total Sales], FILTER(ALL(Products), [Rank] <= EARLIER([Rank]))), [All Product Sales])", snippet: "Cumulative % = DIVIDE(CALCULATE([Total Sales], FILTER(ALL(Products), [Rank] <= EARLIER([Rank]))), [All Product Sales], 0)" },

  // --- STATISTICS PLAYGROUND ---
  { id: "stat_ttest_ind", name: "Two-Sample T-Test (scipy.stats)", language: "statistics", level: "basic", description: "Compare means between two independent groups for statistical significance.", example: "stats.ttest_ind(group_a, group_b, equal_var=False)", snippet: "from scipy import stats\nt_stat, p_val = stats.ttest_ind(df[df['region']=='North America']['revenue'], df[df['region']=='Europe']['revenue'], equal_var=False)\nprint(f't-statistic: {t_stat:.4f}, p-value: {p_val:.4f}')" },
  { id: "stat_anova", name: "One-Way ANOVA (f_oneway)", language: "statistics", level: "intermediate", description: "Test if means across 3+ categories differ significantly.", example: "stats.f_oneway(cat1, cat2, cat3)", snippet: "from scipy import stats\nf_stat, p_val = stats.f_oneway(*[group['revenue'].values for _, group in df.groupby('region')])\nprint(f'ANOVA F-statistic: {f_stat:.4f}, p-value: {p_val:.4f}')" },
  { id: "stat_pearson", name: "Pearson Correlation (pearsonr)", language: "statistics", level: "basic", description: "Measure linear relationship strength and p-value between metrics.", example: "stats.pearsonr(df['revenue'], df['profit'])", snippet: "from scipy import stats\nr, p_val = stats.pearsonr(df['revenue'], df['profit'])\nprint(f'Pearson r: {r:.4f}, p-value: {p_val:.4e}')" },
  { id: "stat_spearman", name: "Spearman Rank Correlation", language: "statistics", level: "intermediate", description: "Non-parametric monotonic correlation for non-normal distributions.", example: "stats.spearmanr(df['revenue'], df['profit'])", snippet: "from scipy import stats\nrho, p_val = stats.spearmanr(df['revenue'], df['profit'])\nprint(f'Spearman rho: {rho:.4f}, p-value: {p_val:.4e}')" },
  { id: "stat_chi2", name: "Chi-Square Test of Independence", language: "statistics", level: "intermediate", description: "Evaluate association between two categorical variables.", example: "stats.chi2_contingency(contingency_table)", snippet: "import pandas as pd\nfrom scipy import stats\ntable = pd.crosstab(df['region'], df['category'])\nchi2, p_val, dof, ex = stats.chi2_contingency(table)\nprint(f'Chi2: {chi2:.4f}, p-value: {p_val:.4f}, DoF: {dof}')" },
  { id: "stat_shapiro", name: "Shapiro-Wilk Normality Test", language: "statistics", level: "basic", description: "Test whether continuous distribution follows Gaussian distribution.", example: "stats.shapiro(df['revenue'])", snippet: "from scipy import stats\nstat, p_val = stats.shapiro(df['revenue'])\nprint(f'W-statistic: {stat:.4f}, Normal: {p_val > 0.05} (p={p_val:.4f})')" },
  { id: "stat_zscore", name: "Z-Score Outlier Detection", language: "statistics", level: "basic", description: "Flag records deviating more than 3 standard deviations from mean.", example: "stats.zscore(df['revenue'])", snippet: "from scipy import stats\ndf['z_score'] = stats.zscore(df['revenue'])\noutliers = df[df['z_score'].abs() > 3]\nprint(f'Identified {len(outliers)} statistical outliers.')" },
  { id: "stat_iqr", name: "Interquartile Range (IQR) Filter", language: "statistics", level: "basic", description: "Identify outliers based on Q1 - 1.5*IQR and Q3 + 1.5*IQR bounds.", example: "q25, q75 = np.percentile(x, [25, 75])", snippet: "q25, q75 = df['revenue'].quantile([0.25, 0.75])\niqr = q75 - q25\nclean_df = df[(df['revenue'] >= q25 - 1.5*iqr) & (df['revenue'] <= q75 + 1.5*iqr)]\nprint(f'Filtered {len(df) - len(clean_df)} boundary outliers.')" },
  { id: "stat_ols", name: "OLS Linear Regression (statsmodels)", language: "statistics", level: "advanced", description: "Fit ordinary least squares regression with summary R-squared & p-values.", example: "sm.OLS(y, sm.add_constant(X)).fit()", snippet: "import statsmodels.api as sm\nX = sm.add_constant(df[['revenue']])\ny = df['profit']\nmodel = sm.OLS(y, X).fit()\nprint(model.summary())" },
  { id: "stat_mannwhitney", name: "Mann-Whitney U Test", language: "statistics", level: "advanced", description: "Non-parametric rank-sum test for two independent samples.", example: "stats.mannwhitneyu(group_a, group_b)", snippet: "from scipy import stats\nu_stat, p_val = stats.mannwhitneyu(df[df['region']=='North America']['revenue'], df[df['region']=='Asia Pacific']['revenue'])\nprint(f'U-stat: {u_stat:.2f}, p-value: {p_val:.4f}')" },

  // --- PYSPARK PLAYGROUND ---
  { id: "spark_read", name: "spark.createDataFrame()", language: "pyspark", level: "basic", description: "Instantiate PySpark distributed DataFrame from pandas or memory.", example: "sdf = spark.createDataFrame(df)", snippet: "from pyspark.sql import SparkSession\nspark = SparkSession.builder.appName('DataQuery-PySpark').getOrCreate()\nsdf = spark.createDataFrame(df)\nsdf.printSchema()" },
  { id: "spark_groupby", name: "groupBy().agg() Sum & Mean", language: "pyspark", level: "basic", description: "Distributed group aggregation by dimension.", example: "sdf.groupBy('region').agg(F.sum('revenue'))", snippet: "from pyspark.sql import functions as F\nagg_df = sdf.groupBy('region').agg(\n    F.sum('revenue').alias('total_revenue'),\n    F.round(F.avg('profit'), 2).alias('avg_profit')\n)\nagg_df.show()" },
  { id: "spark_window_rank", name: "Window.partitionBy() Ranking", language: "pyspark", level: "advanced", description: "Analytical window partition ranking over partitioned keys.", example: "F.rank().over(Window.partitionBy('region').orderBy(...))", snippet: "from pyspark.sql.window import Window\nfrom pyspark.sql import functions as F\nwin = Window.partitionBy('region').orderBy(F.col('revenue').desc())\nranked_df = sdf.withColumn('rank', F.rank().over(win))\nranked_df.select('region', 'category', 'revenue', 'rank').show(10)" },
  { id: "spark_when", name: "F.when().otherwise() Case Statement", language: "pyspark", level: "basic", description: "Conditional column logic expression.", example: "F.when(F.col('profit') > 1000, 'High').otherwise('Low')", snippet: "from pyspark.sql import functions as F\nsdf = sdf.withColumn('tier', F.when(F.col('revenue') > 10000, 'Enterprise').otherwise('Standard'))\nsdf.show(5)" },
  { id: "spark_filter", name: "DataFrame.filter() Predicate", language: "pyspark", level: "basic", description: "Filter rows matching multiple boolean conditions.", example: "sdf.filter((F.col('revenue') > 5000) & (F.col('profit') > 1000))", snippet: "from pyspark.sql import functions as F\nfiltered = sdf.filter((F.col('revenue') > 5000) & (F.col('region') == 'North America'))\nprint(f'Matched {filtered.count()} records.')" },
  { id: "spark_with_column", name: "withColumn() Computed Metric", language: "pyspark", level: "intermediate", description: "Derive new calculated column across distributed partitions.", example: "sdf.withColumn('margin_pct', F.col('profit') / F.col('revenue') * 100)", snippet: "from pyspark.sql import functions as F\nsdf = sdf.withColumn('margin_pct', F.round((F.col('profit') / F.col('revenue')) * 100, 2))\nsdf.select('region', 'revenue', 'profit', 'margin_pct').show(5)" },
  { id: "spark_join", name: "DataFrame.join() Broadcast", language: "pyspark", level: "intermediate", description: "Join two Spark DataFrames with broadcast hash optimization.", example: "sdf.join(F.broadcast(lookup_df), 'category', 'inner')", snippet: "from pyspark.sql import functions as F\njoined_df = sdf.join(F.broadcast(lookup_df), on='category', how='inner')\njoined_df.show(5)" },
  { id: "spark_sql", name: "spark.sql() Direct Query Engine", language: "pyspark", level: "intermediate", description: "Register temporary view and query using Spark SQL dialect.", example: "spark.sql('SELECT region, SUM(revenue) FROM sales GROUP BY 1')", snippet: "sdf.createOrReplaceTempView('sales_view')\nres = spark.sql('SELECT region, SUM(revenue) AS total, AVG(profit) AS avg_p FROM sales_view GROUP BY 1 ORDER BY 2 DESC')\nres.show()" },
  { id: "spark_repartition", name: "repartition() & coalesce()", language: "pyspark", level: "advanced", description: "Control distributed cluster partitioning across executor cores.", example: "sdf.repartition(8, 'region')", snippet: "repartitioned = sdf.repartition(4, 'region')\nprint(f'Partitions count: {repartitioned.rdd.getNumPartitions()}')" },
  { id: "spark_ml_vector", name: "VectorAssembler ML Pipeline", language: "pyspark", level: "advanced", description: "Combine raw columns into ML feature vectors for PySpark MLlib.", example: "VectorAssembler(inputCols=['revenue', 'profit'], outputCol='features')", snippet: "from pyspark.ml.feature import VectorAssembler\nassembler = VectorAssembler(inputCols=['revenue', 'profit'], outputCol='features')\nml_df = assembler.transform(sdf)\nml_df.select('features').show(3)" },

  // --- HADOOP & HIVEQL PLAYGROUND ---
  { id: "hadoop_mapper", name: "MapReduce Java Mapper", language: "hadoop", level: "basic", description: "Extract key-value pairs in distributed Map phase.", example: "public class SalesMapper extends Mapper<LongWritable, Text, Text, DoubleWritable>", snippet: "public static class SalesMapper extends Mapper<LongWritable, Text, Text, DoubleWritable> {\n    private Text region = new Text();\n    private DoubleWritable rev = new DoubleWritable();\n    public void map(LongWritable k, Text val, Context ctx) throws IOException, InterruptedException {\n        String[] cols = val.toString().split(\",\");\n        region.set(cols[1]);\n        rev.set(Double.parseDouble(cols[2]));\n        ctx.write(region, rev);\n    }\n}" },
  { id: "hadoop_reducer", name: "MapReduce Java Reducer", language: "hadoop", level: "basic", description: "Aggregate values across keys in distributed Reduce phase.", example: "public class SalesReducer extends Reducer<Text, DoubleWritable, Text, DoubleWritable>", snippet: "public static class SalesReducer extends Reducer<Text, DoubleWritable, Text, DoubleWritable> {\n    public void reduce(Text key, Iterable<DoubleWritable> vals, Context ctx) throws IOException, InterruptedException {\n        double total = 0;\n        for (DoubleWritable d : vals) total += d.get();\n        ctx.write(key, new DoubleWritable(total));\n    }\n}" },
  { id: "hive_create_table", name: "HiveQL CREATE EXTERNAL TABLE", language: "hadoop", level: "intermediate", description: "Define schema on top of HDFS storage files.", example: "CREATE EXTERNAL TABLE sales (...) STORED AS PARQUET", snippet: "CREATE EXTERNAL TABLE IF NOT EXISTS warehouse.sales_parquet (\n    order_id STRING,\n    customer_id STRING,\n    revenue DOUBLE,\n    profit DOUBLE\n)\nPARTITIONED BY (region STRING, fiscal_year INT)\nSTORED AS PARQUET\nLOCATION '/user/dataquery/warehouse/sales/';" },
  { id: "hive_partition", name: "Hive Partition Pruning", language: "hadoop", level: "intermediate", description: "Query partitioned table with zero-overhead HDFS path pruning.", example: "SELECT * FROM sales WHERE region = 'North America' AND fiscal_year = 2026", snippet: "SELECT category, SUM(revenue) AS total_rev\nFROM warehouse.sales_parquet\nWHERE region = 'North America' AND fiscal_year = 2026\nGROUP BY category\nORDER BY total_rev DESC;" },
  { id: "hive_vectorization", name: "Hive Vectorized Execution", language: "hadoop", level: "advanced", description: "Enable SIMD CPU vectorized processing for 10x query throughput.", example: "SET hive.vectorized.execution.enabled = true;", snippet: "SET hive.vectorized.execution.enabled = true;\nSET hive.vectorized.execution.reduce.enabled = true;\nSET hive.cbo.enable = true;\n\nSELECT region, AVG(profit) FROM warehouse.sales_parquet GROUP BY 1;" },
  { id: "hdfs_ls", name: "HDFS CLI: hdfs dfs -ls", language: "hadoop", level: "basic", description: "List files and directory sizes across HDFS clusters.", example: "hdfs dfs -ls -h /user/dataquery/warehouse/", snippet: "# Inspect HDFS directory listing\nhdfs dfs -ls -h /user/dataquery/warehouse/sales/\nhdfs dfs -du -h /user/dataquery/warehouse/" },
  { id: "hdfs_put", name: "HDFS CLI: hdfs dfs -put", language: "hadoop", level: "basic", description: "Ingest local files into HDFS NameNode replicated blocks.", example: "hdfs dfs -put local_sales.parquet /user/dataquery/landing/", snippet: "# Ingest raw data to distributed HDFS\nhdfs dfs -mkdir -p /user/dataquery/landing/\nhdfs dfs -put sales_q3.parquet /user/dataquery/landing/" },
  { id: "yarn_status", name: "YARN Application Telemetry", language: "hadoop", level: "advanced", description: "Inspect ResourceManager container allocations and queue metrics.", example: "yarn application -status <app_id>", snippet: "# Check YARN MapReduce / Spark status\nyarn application -list -appStates RUNNING\nyarn application -status application_1793198000000_0001" },
  { id: "hive_bucketing", name: "Hive CLUSTERED BY Bucketing", language: "hadoop", level: "advanced", description: "Hash bucket large tables for ultra-fast merge joins.", example: "CLUSTERED BY (customer_id) INTO 16 BUCKETS", snippet: "CREATE TABLE warehouse.sales_bucketed (\n    order_id STRING, customer_id STRING, revenue DOUBLE\n)\nCLUSTERED BY (customer_id) INTO 16 BUCKETS\nSTORED AS ORC;" },
  { id: "hadoop_streaming", name: "Hadoop Streaming (Python)", language: "hadoop", level: "intermediate", description: "Run native Python mapper and reducer scripts over standard I/O.", example: "hadoop jar hadoop-streaming.jar -mapper mapper.py -reducer reducer.py", snippet: "hadoop jar /opt/hadoop/hadoop-streaming.jar \\\n  -input /data/sales.csv \\\n  -output /data/output_py/ \\\n  -mapper \"python3 mapper.py\" \\\n  -reducer \"python3 reducer.py\"" },

  // --- MACHINE LEARNING PLAYGROUND (16 ALGORITHMS EXPLAINED SIMPLY) ---
  { id: "ml_logistic_regression", name: "Logistic Regression", language: "ml", level: "basic", description: "Predicts the probability of a class label.", example: "LogisticRegression(max_iter=1000)", snippet: "from sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression(max_iter=1000)\nmodel.fit(X_train, y_train)\nprint(f'Test Accuracy: {model.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_linear_regression", name: "Linear Regression", language: "ml", level: "basic", description: "Predicts continuous values using a best-fit line.", example: "LinearRegression().fit(X_train, y_train)", snippet: "from sklearn.linear_model import LinearRegression\nreg = LinearRegression().fit(X_train, y_train)\nprint(f'R2 Score: {reg.score(X_test, y_test):.3f}')" },
  { id: "ml_gradient_boosting", name: "Gradient Boosting", language: "ml", level: "advanced", description: "Builds models step by step to reduce errors.", example: "GradientBoostingClassifier(n_estimators=100)", snippet: "from sklearn.ensemble import GradientBoostingClassifier\ngb = GradientBoostingClassifier(n_estimators=100, random_state=42)\ngb.fit(X_train, y_train)\nprint(f'GB Accuracy: {gb.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_pca", name: "Principal Component Analysis (PCA)", language: "ml", level: "advanced", description: "Reduces dimensions while keeping key patterns.", example: "PCA(n_components=2).fit_transform(X)", snippet: "from sklearn.decomposition import PCA\npca = PCA(n_components=2)\nX_pca = pca.fit_transform(X_scaled)\nprint(f'Explained Variance Ratio: {pca.explained_variance_ratio_}')" },
  { id: "ml_decision_tree", name: "Decision Tree", language: "ml", level: "basic", description: "Splits data into branches to make decisions.", example: "DecisionTreeClassifier(max_depth=5)", snippet: "from sklearn.tree import DecisionTreeClassifier\ndt = DecisionTreeClassifier(max_depth=5, random_state=42)\ndt.fit(X_train, y_train)\nprint(f'DT Accuracy: {dt.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_neural_networks", name: "Neural Networks (MLP)", language: "ml", level: "advanced", description: "Learns complex patterns through connected layers.", example: "MLPClassifier(hidden_layer_sizes=(64, 32))", snippet: "from sklearn.neural_network import MLPClassifier\nmlp = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=500, random_state=42)\nmlp.fit(X_train, y_train)\nprint(f'Neural Net Accuracy: {mlp.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_random_forest", name: "Random Forest", language: "ml", level: "basic", description: "Combines many trees to improve prediction accuracy.", example: "RandomForestClassifier(n_estimators=100)", snippet: "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, max_depth=6, random_state=42)\nrf.fit(X_train, y_train)\nprint(f'Random Forest Accuracy: {rf.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_dbscan", name: "DBSCAN", language: "ml", level: "intermediate", description: "Finds dense clusters and detects outliers.", example: "DBSCAN(eps=0.5, min_samples=3)", snippet: "from sklearn.cluster import DBSCAN\ndb = DBSCAN(eps=0.5, min_samples=3).fit(X_scaled)\nprint(f'Clusters found: {len(set(db.labels_)) - (1 if -1 in db.labels_ else 0)}')" },
  { id: "ml_svm", name: "Support Vector Machine (SVM)", language: "ml", level: "intermediate", description: "Finds the best boundary between classes.", example: "SVC(kernel='rbf', C=1.0)", snippet: "from sklearn.svm import SVC\nsvm = SVC(kernel='rbf', C=1.0)\nsvm.fit(X_train_sc, y_train)\nprint(f'SVM Accuracy: {svm.score(X_test_sc, y_test)*100:.1f}%')" },
  { id: "ml_hierarchical", name: "Hierarchical Clustering", language: "ml", level: "intermediate", description: "Builds clusters in a tree-like hierarchy.", example: "AgglomerativeClustering(n_clusters=3)", snippet: "from sklearn.cluster import AgglomerativeClustering\nhc = AgglomerativeClustering(n_clusters=3)\nclusters = hc.fit_predict(X)\nprint('Cluster counts:', pd.Series(clusters).value_counts())" },
  { id: "ml_naive_bayes", name: "Naive Bayes", language: "ml", level: "basic", description: "Uses probabilities to classify data quickly.", example: "GaussianNB()", snippet: "from sklearn.naive_bayes import GaussianNB\nnb = GaussianNB()\nnb.fit(X_train, y_train)\nprint(f'Naive Bayes Accuracy: {nb.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_arima", name: "ARIMA", language: "ml", level: "advanced", description: "Forecasts time-series data using past trends.", example: "ARIMA(ts, order=(1,1,1)).fit()", snippet: "from statsmodels.tsa.arima.model import ARIMA\nmodel = ARIMA(ts, order=(1, 1, 1))\nfitted = model.fit()\nprint(fitted.forecast(steps=7))" },
  { id: "ml_knn", name: "K-Nearest Neighbors (KNN)", language: "ml", level: "basic", description: "Classifies using the labels of nearby points.", example: "KNeighborsClassifier(n_neighbors=5)", snippet: "from sklearn.neighbors import KNeighborsClassifier\nknn = KNeighborsClassifier(n_neighbors=5)\nknn.fit(X_train, y_train)\nprint(f'KNN Accuracy: {knn.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_kmeans", name: "K-Means Clustering", language: "ml", level: "basic", description: "Groups similar data into K clusters.", example: "KMeans(n_clusters=3)", snippet: "from sklearn.cluster import KMeans\nkmeans = KMeans(n_clusters=3, random_state=42)\ndf['cluster_id'] = kmeans.fit_predict(df[['revenue', 'profit']])\nprint(df['cluster_id'].value_counts())" },
  { id: "ml_apriori", name: "Apriori", language: "ml", level: "intermediate", description: "Finds frequent item patterns and association rules.", example: "apriori(basket, min_support=0.05)", snippet: "from mlxtend.frequent_patterns import apriori, association_rules\nitemsets = apriori(basket, min_support=0.05, use_colnames=True)\nrules = association_rules(itemsets, metric='lift', min_threshold=1.0)\nprint(rules.head())" },
  { id: "ml_xgboost", name: "XGBOOST", language: "ml", level: "advanced", description: "A fast boosting method for strong predictive performance.", example: "xgb.XGBClassifier(n_estimators=100)", snippet: "import xgboost as xgb\nclf = xgb.XGBClassifier(n_estimators=100, learning_rate=0.08, random_state=42)\nclf.fit(X_train, y_train)\nprint(f'XGBoost Accuracy: {clf.score(X_test, y_test)*100:.1f}%')" },
  { id: "ml_train_test_split", name: "train_test_split (80/20)", language: "ml", level: "basic", description: "Partition features and target into reproducible training and testing sets.", example: "train_test_split(X, y, test_size=0.2)", snippet: "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)" },
  { id: "ml_confusion_matrix", name: "Confusion Matrix & Heatmap", language: "ml", level: "intermediate", description: "Analyze True Positives, False Positives, True Negatives, and False Negatives.", example: "confusion_matrix(y_test, preds)", snippet: "from sklearn.metrics import confusion_matrix\ncm = confusion_matrix(y_test, preds)\nprint(cm)" },
];

export const ML_ALGORITHMS_EXPLAINED: MLAlgorithmInfo[] = [
  {
    id: "logistic_regression",
    name: "Logistic Regression",
    simpleExplanation: "Predicts the probability of a class label.",
    learningType: "Supervised Learning",
    detailedMeaning: "Predicts the probability of a categorical outcome using the logistic function.",
    useCases: ["Spam detection", "Customer churn", "Disease prediction"],
    pros: ["Easy to implement, interpretable"],
    cons: ["Linear decision boundary, not for complex patterns"],
    task: "classification",
    categoryLabel: "Classification",
    badgeVariant: "python",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const col = dataset.columns.find((c) => c.name === targetCol);
      if (!col) return { isSuitable: false, reason: "Target column not found in dataset." };
      if (selectedFeatures.length === 0) return { isSuitable: false, reason: "Requires at least 1 input feature." };
      if (col.type === "number" && col.distinctCount > 10) {
        return {
          isSuitable: false,
          reason: `Target "${targetCol}" is continuous numeric (${col.distinctCount} unique values). Logistic regression requires discrete or binary class labels.`,
        };
      }
      return { isSuitable: true, reason: `Suitable: Target "${targetCol}" has discrete class labels.` };
    },
    sampleSnippet: `from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X = df[features]
y = df[target]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = LogisticRegression(max_iter=1000, C=1.0)
model.fit(X_train, y_train)
print(f"Logistic Regression Accuracy: {model.score(X_test, y_test)*100:.1f}%")`,
  },
  {
    id: "linear_regression",
    name: "Linear Regression",
    simpleExplanation: "Predicts continuous values using a best-fit line.",
    learningType: "Supervised Learning",
    detailedMeaning: "Models the relationship between features and a continuous numerical target.",
    useCases: ["Price prediction", "Sales forecasting", "Trend analysis"],
    pros: ["Simple, fast, interpretable"],
    cons: ["Assumes linear relationship, sensitive to outliers"],
    task: "regression",
    categoryLabel: "Regression",
    badgeVariant: "info",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const col = dataset.columns.find((c) => c.name === targetCol);
      if (!col) return { isSuitable: false, reason: "Target column not found." };
      if (selectedFeatures.length === 0) return { isSuitable: false, reason: "Requires at least 1 input feature." };
      if (col.type !== "number") {
        return {
          isSuitable: false,
          reason: `Target "${targetCol}" is categorical string. Linear regression requires a continuous numeric target.`,
        };
      }
      return { isSuitable: true, reason: `Suitable: Target "${targetCol}" is continuous numeric.` };
    },
    sampleSnippet: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error

X = df[features]
y = df[target]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = LinearRegression()
model.fit(X_train, y_train)
preds = model.predict(X_test)
print(f"R² Score: {r2_score(y_test, preds):.3f}, RMSE: {mean_squared_error(y_test, preds, squared=False):.2f}")`,
  },
  {
    id: "gradient_boosting",
    name: "Gradient Boosting",
    simpleExplanation: "Builds models step by step to reduce errors.",
    task: "classification",
    categoryLabel: "Ensemble Boosting",
    badgeVariant: "ml",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      if (selectedFeatures.length === 0) return { isSuitable: false, reason: "Requires at least 1 input feature." };
      return { isSuitable: true, reason: "Suitable: Iteratively trains weak learners to minimize residual loss." };
    },
    sampleSnippet: `from sklearn.ensemble import GradientBoostingClassifier

model = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3, random_state=42)
model.fit(X_train, y_train)
print(f"Gradient Boosting Accuracy: {model.score(X_test, y_test)*100:.1f}%")`,
  },
  {
    id: "pca",
    name: "Principal Component Analysis (PCA)",
    simpleExplanation: "Reduces dimensions while keeping key patterns.",
    task: "dimensionality_reduction",
    categoryLabel: "Dimensionality Reduction",
    badgeVariant: "statistics",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const numFeatures = selectedFeatures.filter((f) => {
        const c = dataset.columns.find((col) => col.name === f);
        return c?.type === "number";
      });
      if (numFeatures.length < 3) {
        return {
          isSuitable: false,
          reason: `Only ${numFeatures.length} numeric features selected. PCA requires at least 3 numeric dimensions to meaningfully compress variance.`,
        };
      }
      return { isSuitable: true, reason: `Suitable: ${numFeatures.length} numeric features ready for orthogonal eigenvector projection.` };
    },
    sampleSnippet: `from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X_scaled = StandardScaler().fit_transform(df[features])
pca = PCA(n_components=2)
components = pca.fit_transform(X_scaled)
print(f"Explained Variance Ratio: {pca.explained_variance_ratio_}")`,
  },
  {
    id: "decision_tree",
    name: "Decision Tree",
    simpleExplanation: "Splits data into branches to make decisions.",
    learningType: "Supervised Learning",
    detailedMeaning: "Tree-like model of decisions and consequences.",
    useCases: ["Credit scoring", "Customer segmentation", "Fraud detection"],
    pros: ["Easy to interpret, handles non-linear data"],
    cons: ["Prone to overfitting"],
    task: "classification",
    categoryLabel: "Tree Models",
    badgeVariant: "python",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      if (selectedFeatures.length === 0) return { isSuitable: false, reason: "Requires at least 1 input feature." };
      return { isSuitable: true, reason: "Suitable: Non-parametric recursive splitting handles mixed feature types." };
    },
    sampleSnippet: `from sklearn.tree import DecisionTreeClassifier

dt = DecisionTreeClassifier(max_depth=5, criterion="gini", random_state=42)
dt.fit(X_train, y_train)
print(f"Decision Tree Accuracy: {dt.score(X_test, y_test)*100:.1f}%")`,
  },
  {
    id: "neural_networks",
    name: "Neural Networks",
    simpleExplanation: "Learns complex patterns through connected layers.",
    task: "deep_learning",
    categoryLabel: "Deep Learning (MLP)",
    badgeVariant: "dax",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      if (dataset.rowCount < 10) {
        return {
          isSuitable: false,
          reason: `Dataset has only ${dataset.rowCount} rows. Neural networks require larger sample sizes (≥ 10 rows) to optimize multi-layer weights.`,
        };
      }
      if (selectedFeatures.length < 2) {
        return { isSuitable: false, reason: "Requires at least 2 input features for hidden layer connections." };
      }
      return { isSuitable: true, reason: `Suitable: ${dataset.rowCount} rows and ${selectedFeatures.length} features available for neural learning.` };
    },
    sampleSnippet: `from sklearn.neural_network import MLPClassifier

mlp = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=500, activation="relu", random_state=42)
mlp.fit(X_train, y_train)
print(f"Neural Network Test Accuracy: {mlp.score(X_test, y_test)*100:.1f}%")`,
  },
  {
    id: "random_forest",
    name: "Random Forest",
    simpleExplanation: "Combines many trees to improve prediction accuracy.",
    learningType: "Supervised Learning",
    detailedMeaning: "Ensemble of decision trees that improves accuracy and reduces overfitting.",
    useCases: ["Image classification", "Tabular data modeling", "Predictive analytics"],
    pros: ["High accuracy, robust, handles large datasets"],
    cons: ["Less interpretable, more computational cost"],
    task: "classification",
    categoryLabel: "Ensemble Bagging",
    badgeVariant: "success",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      if (selectedFeatures.length === 0) return { isSuitable: false, reason: "Requires at least 1 input feature." };
      return { isSuitable: true, reason: "Suitable: Ensemble bagging reduces model variance and prevents overfitting." };
    },
    sampleSnippet: `from sklearn.ensemble import RandomForestClassifier

rf = RandomForestClassifier(n_estimators=100, max_depth=6, random_state=42)
rf.fit(X_train, y_train)
print(f"Random Forest Accuracy: {rf.score(X_test, y_test)*100:.1f}%")`,
  },
  {
    id: "dbscan",
    name: "DBSCAN",
    simpleExplanation: "Finds dense clusters and detects outliers.",
    task: "clustering",
    categoryLabel: "Density Clustering",
    badgeVariant: "pyspark",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const numFeatures = selectedFeatures.filter((f) => {
        const c = dataset.columns.find((col) => col.name === f);
        return c?.type === "number";
      });
      if (numFeatures.length < 2) {
        return {
          isSuitable: false,
          reason: `Requires at least 2 continuous numeric features for spatial density calculation (currently ${numFeatures.length}).`,
        };
      }
      if (dataset.rowCount < 10) {
        return {
          isSuitable: false,
          reason: `Requires at least 10 rows for dense neighborhood estimation (currently ${dataset.rowCount}).`,
        };
      }
      return { isSuitable: true, reason: `Suitable: ${numFeatures.length} continuous spatial features with ${dataset.rowCount} samples.` };
    },
    sampleSnippet: `from sklearn.cluster import DBSCAN
from sklearn.preprocessing import StandardScaler

X_scaled = StandardScaler().fit_transform(df[features])
db = DBSCAN(eps=0.5, min_samples=3).fit(X_scaled)
print(f"Clusters found: {len(set(db.labels_)) - (1 if -1 in db.labels_ else 0)}, Outliers: {list(db.labels_).count(-1)}")`,
  },
  {
    id: "svm",
    name: "Support Vector Machine (SVM)",
    simpleExplanation: "Finds the best boundary between classes.",
    learningType: "Supervised Learning",
    detailedMeaning: "Finds the optimal hyperplane that best separates classes.",
    useCases: ["Text classification", "Image recognition", "Bioinformatics"],
    pros: ["Effective in high-dimensional spaces, versatile"],
    cons: ["Slow on large datasets, hard to tune"],
    task: "classification",
    categoryLabel: "Kernel Classification",
    badgeVariant: "dax",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const col = dataset.columns.find((c) => c.name === targetCol);
      if (!col) return { isSuitable: false, reason: "Target column not found." };
      if (col.type === "number" && col.distinctCount > 10) {
        return {
          isSuitable: false,
          reason: `Target "${targetCol}" is continuous numeric. SVM classifier requires categorical/discrete class labels for hyperplane separation.`,
        };
      }
      const numFeatures = selectedFeatures.filter((f) => dataset.columns.find((c) => c.name === f)?.type === "number");
      if (numFeatures.length < 2) {
        return { isSuitable: false, reason: "Requires at least 2 numeric features for hyperplane decision boundary." };
      }
      return { isSuitable: true, reason: `Suitable: Discrete target "${targetCol}" and ${numFeatures.length} features available.` };
    },
    sampleSnippet: `from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler

X_train_sc = StandardScaler().fit_transform(X_train)
X_test_sc = StandardScaler().fit_transform(X_test)
svm = SVC(kernel="rbf", C=1.0, probability=True)
svm.fit(X_train_sc, y_train)
print(f"SVM Test Accuracy: {svm.score(X_test_sc, y_test)*100:.1f}%")`,
  },
  {
    id: "hierarchical_clustering",
    name: "Hierarchical Clustering",
    simpleExplanation: "Builds clusters in a tree-like hierarchy.",
    task: "clustering",
    categoryLabel: "Hierarchical Clustering",
    badgeVariant: "pro",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const numFeatures = selectedFeatures.filter((f) => dataset.columns.find((c) => c.name === f)?.type === "number");
      if (numFeatures.length < 2) {
        return {
          isSuitable: false,
          reason: `Requires at least 2 numeric features for distance matrix (currently ${numFeatures.length}).`,
        };
      }
      return { isSuitable: true, reason: `Suitable: ${numFeatures.length} numeric features ready for agglomerative linkage.` };
    },
    sampleSnippet: `from sklearn.cluster import AgglomerativeClustering

hc = AgglomerativeClustering(n_clusters=3, linkage="ward")
df["cluster_id"] = hc.fit_predict(df[features])
print("Hierarchical cluster allocation counts:\\n", df["cluster_id"].value_counts())`,
  },
  {
    id: "naive_bayes",
    name: "Naive Bayes",
    simpleExplanation: "Uses probabilities to classify data quickly.",
    learningType: "Supervised Learning",
    detailedMeaning: "Probabilistic classifier based on Bayes' theorem with feature independence assumption.",
    useCases: ["Spam filtering", "Sentiment analysis", "Document classification"],
    pros: ["Fast, works well with small data"],
    cons: ["Independence assumption rarely holds"],
    task: "classification",
    categoryLabel: "Probabilistic Classification",
    badgeVariant: "danger",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const col = dataset.columns.find((c) => c.name === targetCol);
      if (!col) return { isSuitable: false, reason: "Target column not found." };
      if (col.type === "number" && col.distinctCount > 10) {
        return {
          isSuitable: false,
          reason: `Target "${targetCol}" is continuous numeric. Naive Bayes requires categorical class targets to compute prior and posterior probabilities.`,
        };
      }
      return { isSuitable: true, reason: `Suitable: Target "${targetCol}" is categorical discrete.` };
    },
    sampleSnippet: `from sklearn.naive_bayes import GaussianNB

nb = GaussianNB()
nb.fit(X_train, y_train)
print(f"Naive Bayes Accuracy: {nb.score(X_test, y_test)*100:.1f}%")`,
  },
  {
    id: "arima",
    name: "ARIMA",
    simpleExplanation: "Forecasts time-series data using past trends.",
    task: "time_series",
    categoryLabel: "Time-Series Forecasting",
    badgeVariant: "statistics",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const hasDate = dataset.columns.some(
        (c) => c.type === "date" || /date|time|year|month|day/i.test(c.name)
      );
      if (!hasDate) {
        return {
          isSuitable: false,
          reason: "Requires a Date/Time temporal column in dataset (e.g. 'order_date', 'timestamp') for sequential autoregression.",
        };
      }
      const numCol = dataset.columns.find((c) => c.name === targetCol);
      if (numCol && numCol.type !== "number") {
        return {
          isSuitable: false,
          reason: `Target metric "${targetCol}" must be continuous numeric for time-series forecasting.`,
        };
      }
      return { isSuitable: true, reason: "Suitable: Chronological date column detected for autoregressive moving average trend fitting." };
    },
    sampleSnippet: `from statsmodels.tsa.arima.model import ARIMA

ts = df.set_index("order_date")[target].sort_index()
model = ARIMA(ts, order=(1, 1, 1))
fitted = model.fit()
forecast = fitted.forecast(steps=7)
print("7-Day Forecast Horizon:\\n", forecast)`,
  },
  {
    id: "knn",
    name: "K-Nearest Neighbors (KNN)",
    simpleExplanation: "Classifies using the labels of nearby points.",
    learningType: "Supervised Learning",
    detailedMeaning: "Predicts based on the majority class (or average) of nearest neighbors.",
    useCases: ["Recommendation systems", "Anomaly detection", "Pattern recognition"],
    pros: ["Simple, no training phase"],
    cons: ["Slow predictor, sensitive to scale and irrelevant features"],
    task: "classification",
    categoryLabel: "Instance-Based Learning",
    badgeVariant: "sql",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const col = dataset.columns.find((c) => c.name === targetCol);
      if (!col) return { isSuitable: false, reason: "Target column not found." };
      if (col.type === "number" && col.distinctCount > 10) {
        return {
          isSuitable: false,
          reason: `Target "${targetCol}" is continuous numeric. KNN classifier requires discrete class labels to vote on neighbor majorities.`,
        };
      }
      if (selectedFeatures.length === 0) return { isSuitable: false, reason: "Requires at least 1 feature." };
      return { isSuitable: true, reason: `Suitable: Discrete target "${targetCol}" with ${selectedFeatures.length} distance features.` };
    },
    sampleSnippet: `from sklearn.neighbors import KNeighborsClassifier

knn = KNeighborsClassifier(n_neighbors=5, metric="minkowski", p=2)
knn.fit(X_train, y_train)
print(f"KNN Test Accuracy: {knn.score(X_test, y_test)*100:.1f}%")`,
  },
  {
    id: "kmeans",
    name: "K-Means Clustering",
    simpleExplanation: "Groups similar data into K clusters.",
    learningType: "Unsupervised Learning",
    detailedMeaning: "Partitions data into K clusters based on feature similarity.",
    useCases: ["Customer segmentation", "Market analysis", "Image compression"],
    pros: ["Simple, fast, scalable"],
    cons: ["Needs K in advance, sensitive to initialization & outliers"],
    task: "clustering",
    categoryLabel: "Centroid Clustering",
    badgeVariant: "pyspark",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const numFeatures = selectedFeatures.filter((f) => dataset.columns.find((c) => c.name === f)?.type === "number");
      if (numFeatures.length < 2) {
        return {
          isSuitable: false,
          reason: `Requires at least 2 continuous numeric features for Euclidean centroid convergence (currently ${numFeatures.length}).`,
        };
      }
      return { isSuitable: true, reason: `Suitable: ${numFeatures.length} numeric dimensions available for K-Means clustering.` };
    },
    sampleSnippet: `from sklearn.cluster import KMeans

kmeans = KMeans(n_clusters=3, n_init=10, random_state=42)
df["cluster_label"] = kmeans.fit_predict(df[features])
print("Cluster Centroids:\\n", kmeans.cluster_centers_)`,
  },
  {
    id: "apriori",
    name: "Apriori",
    simpleExplanation: "Finds frequent item patterns and association rules.",
    task: "association_rules",
    categoryLabel: "Association Rule Mining",
    badgeVariant: "hadoop",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      const catCols = dataset.columns.filter((c) => c.type === "string");
      if (catCols.length < 2) {
        return {
          isSuitable: false,
          reason: `Requires at least 2 categorical basket/itemset columns (currently ${catCols.length}). Apriori discovers co-occurrence rules between items.`,
        };
      }
      return { isSuitable: true, reason: `Suitable: ${catCols.length} categorical item columns available for basket rule discovery.` };
    },
    sampleSnippet: `import pandas as pd
from mlxtend.frequent_patterns import apriori, association_rules

basket = pd.crosstab(df["order_id"], df["category"]).astype(bool)
frequent_itemsets = apriori(basket, min_support=0.05, use_colnames=True)
rules = association_rules(frequent_itemsets, metric="lift", min_threshold=1.0)
print(rules.head())`,
  },
  {
    id: "xgboost",
    name: "XGBOOST",
    simpleExplanation: "A fast boosting method for strong predictive performance.",
    task: "classification",
    categoryLabel: "Extreme Gradient Boosting",
    badgeVariant: "pro",
    checkSuitability: (dataset, targetCol, selectedFeatures) => {
      if (selectedFeatures.length < 2) {
        return { isSuitable: false, reason: "Requires at least 2 features for regularized gradient boosting trees." };
      }
      return { isSuitable: true, reason: "Suitable: Fast tree boosting with L1/L2 regularization on tabular data." };
    },
    sampleSnippet: `import xgboost as xgb

clf = xgb.XGBClassifier(n_estimators=100, learning_rate=0.08, max_depth=4, random_state=42)
clf.fit(X_train, y_train)
print(f"XGBoost Test Accuracy: {clf.score(X_test, y_test)*100:.1f}%")`,
  },
];

export const CONNECTORS: ConnectorItem[] = [
  { id: "csv_excel", name: "CSV / Excel Upload", category: "Files & Storage", icon: "FileSpreadsheet", status: "Connected", description: "Direct drag-and-drop parsing for .csv, .xlsx, .xls, and .tsv files." },
  { id: "google_drive", name: "Google Drive", category: "Files & Storage", icon: "HardDrive", status: "Connected", description: "Auto-sync CSV and Excel spreadsheets stored in team folders." },
  { id: "google_sheets", name: "Google Sheets", category: "Files & Storage", icon: "Table", status: "Connected", description: "Live real-time feed from Google Sheet workbooks with instant refresh." },
  { id: "mysql", name: "MySQL Database", category: "Databases", icon: "Database", status: "Needs auth", description: "Direct SQL connection to self-hosted or cloud MySQL 8.x instances." },
  { id: "mongodb", name: "MongoDB Atlas", category: "Databases", icon: "Boxes", status: "Needs auth", description: "BSON document query ingestion flattened into tabular dataframes." },
  { id: "shopify", name: "Shopify Store", category: "Apps & Marketing", icon: "ShoppingBag", status: "Needs auth", description: "Orders, customers, inventory, and gross margin analytics feed." },
  { id: "ga4", name: "Google Analytics 4", category: "Apps & Marketing", icon: "Activity", status: "Needs auth", description: "Traffic sessions, conversions, page paths, and marketing channels." },
  { id: "rest_api", name: "REST API Webhook", category: "Custom", icon: "Globe", status: "Connected", description: "Poll or listen to custom JSON payloads via authenticated HTTP endpoints." },
  { id: "snowflake", name: "Snowflake Warehouse", category: "Databases", icon: "Cloud", status: "Coming soon", description: "Enterprise warehouse integration with push-down query optimization." },
];
