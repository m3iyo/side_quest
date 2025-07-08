import '../widgets/pick_adventurer_widget.dart';
import '../widgets/quest_history_widget.dart';
import '../widgets/working_adventurer_copy_widget.dart';
import '../widgets/working_adventurer_widget.dart';
import '../../../core/config/flutter_flow/flutter_flow_button_tabbar.dart';
import '../../../core/config/flutter_flow/flutter_flow_theme.dart';
import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'package:flutter/material.dart';
import 'job_navigation_model.dart';
export 'job_navigation_model.dart';

class JobNavigationWidget extends StatefulWidget {
  const JobNavigationWidget({super.key});

  @override
  State<JobNavigationWidget> createState() => _JobNavigationWidgetState();
}

class _JobNavigationWidgetState extends State<JobNavigationWidget>
    with TickerProviderStateMixin {
  late JobNavigationModel _model;

  final scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  void initState() {
    super.initState();
    _model = createModel(context, () => JobNavigationModel());

    _model.tabBarController = TabController(
      vsync: this,
      length: 3,
      initialIndex: 0,
    )..addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _model.dispose();

    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => _model.unfocusNode.canRequestFocus
          ? FocusScope.of(context).requestFocus(_model.unfocusNode)
          : FocusScope.of(context).unfocus(),
      child: Scaffold(
        key: scaffoldKey,
        backgroundColor: const Color(0xFFFFFBE5),
        appBar: PreferredSize(
          preferredSize: const Size.fromHeight(155.0),
          child: AppBar(
            backgroundColor: const Color(0xFFEBDFA5),
            automaticallyImplyLeading: false,
            title: Padding(
              padding:
                  const EdgeInsetsDirectional.fromSTEB(20.0, 70.0, 0.0, 0.0),
              child: Text(
                'JobQuests',
                style: FlutterFlowTheme.of(context).titleLarge.override(
                      fontFamily: 'Russo One',
                      color: const Color(0xFF382D2D),
                      fontSize: 35.0,
                      letterSpacing: 0.0,
                    ),
              ),
            ),
            actions: const [],
            centerTitle: false,
            toolbarHeight: 155.0,
            elevation: 2.0,
          ),
        ),
        body: SafeArea(
          top: true,
          child: Column(
            mainAxisSize: MainAxisSize.max,
            children: [
              const Divider(
                height: 1.0,
                thickness: 1.0,
                color: Colors.black,
              ),
              Expanded(
                child: Padding(
                  padding: const EdgeInsetsDirectional.fromSTEB(
                      20.0, 25.0, 20.0, 0.0),
                  child: Column(
                    children: [
                      Align(
                        alignment: const Alignment(0.0, 0),
                        child: FlutterFlowButtonTabBar(
                          useToggleButtonStyle: false,
                          labelStyle:
                              FlutterFlowTheme.of(context).titleMedium.override(
                                    fontFamily: 'Poppins',
                                    letterSpacing: 0.0,
                                  ),
                          unselectedLabelStyle: const TextStyle(),
                          labelColor: FlutterFlowTheme.of(context).primaryText,
                          unselectedLabelColor:
                              FlutterFlowTheme.of(context).primaryText,
                          backgroundColor: const Color(0xFFFFC567),
                          unselectedBackgroundColor:
                              FlutterFlowTheme.of(context).alternate,
                          borderColor: Colors.black,
                          unselectedBorderColor:
                              FlutterFlowTheme.of(context).primaryText,
                          borderWidth: 1.0,
                          borderRadius: 100.0,
                          elevation: 0.0,
                          buttonMargin: const EdgeInsetsDirectional.fromSTEB(
                              8.0, 0.0, 8.0, 0.0),
                          padding: const EdgeInsets.all(4.0),
                          tabs: const [
                            Tab(
                              text: 'My post',
                            ),
                            Tab(
                              text: 'Activity',
                            ),
                            Tab(
                              text: 'History',
                            ),
                          ],
                          controller: _model.tabBarController,
                          onTap: (i) async {
                            [() async {}, () async {}, () async {}][i]();
                          },
                        ),
                      ),
                      Expanded(
                        child: TabBarView(
                          controller: _model.tabBarController,
                          children: [
                            Padding(
                              padding: const EdgeInsetsDirectional.fromSTEB(
                                  10.0, 20.0, 10.0, 0.0),
                              child: SingleChildScrollView(
                                child: Column(
                                  mainAxisSize: MainAxisSize.max,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      'Choose an adventurer!',
                                      style: FlutterFlowTheme.of(context)
                                          .bodyMedium
                                          .override(
                                            fontFamily: 'Russo One',
                                            color: const Color(0xFF382D2D),
                                            fontSize: 20.0,
                                            letterSpacing: 0.0,
                                          ),
                                    ),
                                    Padding(
                                      padding:
                                          const EdgeInsetsDirectional.fromSTEB(
                                              0.0, 15.0, 0.0, 15.0),
                                      child: wrapWithModel(
                                        model: _model.pickAdventurerModel,
                                        updateCallback: () => setState(() {}),
                                        child: const PickAdventurerWidget(),
                                      ),
                                    ),
                                    const Divider(
                                      height: 1.0,
                                      thickness: 1.0,
                                      color: Colors.black,
                                    ),
                                    Padding(
                                      padding:
                                          const EdgeInsetsDirectional.fromSTEB(
                                              0.0, 15.0, 0.0, 15.0),
                                      child: Text(
                                        'Adventurer is working on...',
                                        style: FlutterFlowTheme.of(context)
                                            .bodyMedium
                                            .override(
                                              fontFamily: 'Russo One',
                                              color: const Color(0xFF382D2D),
                                              fontSize: 19.0,
                                              letterSpacing: 0.0,
                                            ),
                                      ),
                                    ),
                                    wrapWithModel(
                                      model: _model.workingAdventurerModel,
                                      updateCallback: () => setState(() {}),
                                      child: const WorkingAdventurerWidget(),
                                    ),
                                  ].divide(const SizedBox(height: 2.0)),
                                ),
                              ),
                            ),
                            Padding(
                              padding: const EdgeInsetsDirectional.fromSTEB(
                                  10.0, 20.0, 10.0, 0.0),
                              child: SingleChildScrollView(
                                child: Column(
                                  mainAxisSize: MainAxisSize.max,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Padding(
                                      padding:
                                          const EdgeInsetsDirectional.fromSTEB(
                                              0.0, 0.0, 0.0, 20.0),
                                      child: Text(
                                        'Im working on this...',
                                        style: FlutterFlowTheme.of(context)
                                            .bodyMedium
                                            .override(
                                              fontFamily: 'Russo One',
                                              color: const Color(0xFF382D2D),
                                              fontSize: 20.0,
                                              letterSpacing: 0.0,
                                            ),
                                      ),
                                    ),
                                    wrapWithModel(
                                      model: _model.workingAdventurerCopyModel,
                                      updateCallback: () => setState(() {}),
                                      child:
                                          const WorkingAdventurerCopyWidget(),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                            Padding(
                              padding: const EdgeInsets.all(20.0),
                              child: SingleChildScrollView(
                                child: Column(
                                  mainAxisSize: MainAxisSize.max,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Padding(
                                      padding:
                                          const EdgeInsetsDirectional.fromSTEB(
                                              0.0, 0.0, 0.0, 20.0),
                                      child: Text(
                                        'Turning back time...',
                                        style: FlutterFlowTheme.of(context)
                                            .bodyMedium
                                            .override(
                                              fontFamily: 'Russo One',
                                              fontSize: 20.0,
                                              letterSpacing: 0.0,
                                            ),
                                      ),
                                    ),
                                    wrapWithModel(
                                      model: _model.questHistoryModel,
                                      updateCallback: () => setState(() {}),
                                      child: const QuestHistoryWidget(),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}


